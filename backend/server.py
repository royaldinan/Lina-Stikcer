from dotenv import load_dotenv
from pathlib import Path
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

import os
import logging
import uuid
import bcrypt
import jwt
from datetime import datetime, timezone, timedelta
from typing import List, Optional

from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends, Query
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr

from google.oauth2 import id_token as google_id_token
from google.auth.transport import requests as google_requests

# ---------- DB ----------
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

JWT_ALGORITHM = "HS256"
GOOGLE_CLIENT_ID = os.environ.get("GOOGLE_CLIENT_ID", "")


def get_jwt_secret() -> str:
    return os.environ["JWT_SECRET"]


# ---------- Helpers ----------
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    if not hashed:
        return False
    try:
        return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))
    except Exception:
        return False


def create_access_token(user_id: str, email: str, role: str) -> str:
    payload = {
        "sub": user_id, "email": email, "role": role,
        "exp": datetime.now(timezone.utc) + timedelta(hours=12),
        "type": "access",
    }
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)


def create_refresh_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(days=7),
        "type": "refresh",
    }
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)


def set_auth_cookies(response: Response, access_token: str, refresh_token: str):
    response.set_cookie("access_token", access_token, httponly=True, secure=False,
                        samesite="lax", max_age=43200, path="/")
    response.set_cookie("refresh_token", refresh_token, httponly=True, secure=False,
                        samesite="lax", max_age=604800, path="/")


def public_user(u: dict) -> dict:
    return {
        "id": u["id"],
        "email": u["email"],
        "name": u.get("name", ""),
        "role": u.get("role", "user"),
        "avatar_url": u.get("avatar_url"),
        "created_at": u.get("created_at"),
    }


async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"id": payload["sub"]}, {"_id": 0})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


async def get_admin_user(user: dict = Depends(get_current_user)) -> dict:
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return user


def issue_tokens_for_user(response: Response, user: dict) -> str:
    access = create_access_token(user["id"], user["email"], user.get("role", "user"))
    refresh = create_refresh_token(user["id"])
    set_auth_cookies(response, access, refresh)
    return access


# ---------- Models ----------
class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)
    name: str = Field(min_length=1, max_length=80)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class GoogleLoginRequest(BaseModel):
    id_token: str


class CategoryIn(BaseModel):
    name: str
    slug: str
    description: Optional[str] = ""


class ProductIn(BaseModel):
    name: str
    slug: str
    description: str = ""
    price: int = 0  # IDR
    category_slug: str
    images: List[str] = []
    shopee_url: str
    sticker_count: int = 0
    file_format: str = "PNG"
    is_featured: bool = False
    is_active: bool = True


class ReviewIn(BaseModel):
    product_id: str
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=2, max_length=600)


class BannerIn(BaseModel):
    title: str
    subtitle: Optional[str] = ""
    image_url: str
    link_url: Optional[str] = ""
    is_active: bool = True


class SiteContentIn(BaseModel):
    key: str
    value: dict


# ---------- App / Router ----------
app = FastAPI(title="Lina's Sticker Studio API")
api = APIRouter(prefix="/api")


@api.get("/")
async def root():
    return {"message": "Lina's Sticker Studio API", "status": "ok"}


# ---------- AUTH ----------
@api.post("/auth/register")
async def register(payload: RegisterRequest, response: Response):
    email = payload.email.lower().strip()
    if await db.users.find_one({"email": email}):
        raise HTTPException(status_code=400, detail="Email sudah terdaftar")
    user_id = str(uuid.uuid4())
    user_doc = {
        "id": user_id,
        "email": email,
        "name": payload.name.strip(),
        "password_hash": hash_password(payload.password),
        "role": "user",
        "avatar_url": None,
        "provider": "local",
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.users.insert_one(user_doc)
    access = issue_tokens_for_user(response, user_doc)
    return {"user": public_user(user_doc), "access_token": access}


@api.post("/auth/login")
async def login(payload: LoginRequest, response: Response):
    email = payload.email.lower().strip()
    user = await db.users.find_one({"email": email}, {"_id": 0})
    if not user:
        raise HTTPException(status_code=401, detail="Email atau password salah")
    if user.get("provider") == "google" and not user.get("password_hash"):
        raise HTTPException(status_code=401, detail="Akun ini terdaftar via Google. Silakan login dengan Google.")
    if not verify_password(payload.password, user.get("password_hash", "")):
        raise HTTPException(status_code=401, detail="Email atau password salah")
    access = issue_tokens_for_user(response, user)
    return {"user": public_user(user), "access_token": access}


@api.post("/auth/google")
async def google_login(payload: GoogleLoginRequest, response: Response):
    try:
        idinfo = google_id_token.verify_oauth2_token(
            payload.id_token,
            google_requests.Request(),
            audience=GOOGLE_CLIENT_ID,
        )
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Token Google tidak valid: {str(e)}")

    g_email = (idinfo.get("email") or "").lower().strip()
    g_name = idinfo.get("name", "")
    g_avatar = idinfo.get("picture")

    if not g_email:
        raise HTTPException(status_code=400, detail="Email tidak tersedia dari Google")

    user = await db.users.find_one({"email": g_email}, {"_id": 0})

    if user:
        # Existing user — update avatar if from Google and log them in
        updates = {}
        if g_avatar and not user.get("avatar_url"):
            updates["avatar_url"] = g_avatar
        if user.get("provider") != "google":
            updates["provider"] = "google"
        if updates:
            await db.users.update_one({"email": g_email}, {"$set": updates})
            user.update(updates)
    else:
        # Create new user via Google
        user_id = str(uuid.uuid4())
        user = {
            "id": user_id,
            "email": g_email,
            "name": g_name,
            "password_hash": None,
            "role": "user",
            "avatar_url": g_avatar,
            "provider": "google",
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        await db.users.insert_one(user)

    access = issue_tokens_for_user(response, user)
    return {"user": public_user(user), "access_token": access}


@api.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"ok": True}


@api.get("/auth/me")
async def me(user: dict = Depends(get_current_user)):
    return public_user(user)


# ---------- CATEGORIES ----------
@api.get("/categories")
async def list_categories():
    cats = await db.categories.find({}, {"_id": 0}).sort("name", 1).to_list(200)
    return cats


@api.post("/categories")
async def create_category(payload: CategoryIn, _: dict = Depends(get_admin_user)):
    if await db.categories.find_one({"slug": payload.slug}):
        raise HTTPException(status_code=400, detail="Slug sudah dipakai")
    doc = {"id": str(uuid.uuid4()), **payload.model_dump(),
           "created_at": datetime.now(timezone.utc).isoformat()}
    await db.categories.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.put("/categories/{cat_id}")
async def update_category(cat_id: str, payload: CategoryIn, _: dict = Depends(get_admin_user)):
    res = await db.categories.update_one({"id": cat_id}, {"$set": payload.model_dump()})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Kategori tidak ditemukan")
    return {"ok": True}


@api.delete("/categories/{cat_id}")
async def delete_category(cat_id: str, _: dict = Depends(get_admin_user)):
    await db.categories.delete_one({"id": cat_id})
    return {"ok": True}


# ---------- PRODUCTS ----------
@api.get("/products")
async def list_products(
    category: Optional[str] = None,
    q: Optional[str] = None,
    sort: Optional[str] = "newest",
    featured: Optional[bool] = None,
    limit: int = 60,
):
    query: dict = {"is_active": True}
    if category:
        query["category_slug"] = category
    if featured is not None:
        query["is_featured"] = featured
    if q:
        query["$or"] = [
            {"name": {"$regex": q, "$options": "i"}},
            {"description": {"$regex": q, "$options": "i"}},
        ]
    sort_field = [("created_at", -1)]
    if sort == "price_asc":
        sort_field = [("price", 1)]
    elif sort == "price_desc":
        sort_field = [("price", -1)]
    elif sort == "popular":
        sort_field = [("click_count", -1)]
    items = await db.products.find(query, {"_id": 0}).sort(sort_field).limit(limit).to_list(limit)
    return items


@api.get("/products/{slug}")
async def get_product(slug: str):
    p = await db.products.find_one({"slug": slug}, {"_id": 0})
    if not p:
        raise HTTPException(status_code=404, detail="Produk tidak ditemukan")
    related = await db.products.find(
        {"category_slug": p["category_slug"], "slug": {"$ne": slug}, "is_active": True},
        {"_id": 0}
    ).limit(4).to_list(4)
    return {"product": p, "related": related}


@api.post("/products")
async def create_product(payload: ProductIn, _: dict = Depends(get_admin_user)):
    if await db.products.find_one({"slug": payload.slug}):
        raise HTTPException(status_code=400, detail="Slug sudah dipakai")
    doc = {
        "id": str(uuid.uuid4()),
        **payload.model_dump(),
        "click_count": 0,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.products.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.put("/products/{product_id}")
async def update_product(product_id: str, payload: ProductIn, _: dict = Depends(get_admin_user)):
    res = await db.products.update_one({"id": product_id}, {"$set": payload.model_dump()})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Produk tidak ditemukan")
    return {"ok": True}


@api.delete("/products/{product_id}")
async def delete_product(product_id: str, _: dict = Depends(get_admin_user)):
    await db.products.delete_one({"id": product_id})
    return {"ok": True}


@api.post("/products/{product_id}/click")
async def track_click(product_id: str, request: Request):
    await db.products.update_one({"id": product_id}, {"$inc": {"click_count": 1}})
    user = None
    try:
        user = await get_current_user(request)
    except HTTPException:
        pass
    if user:
        await db.view_history.update_one(
            {"user_id": user["id"], "product_id": product_id},
            {"$set": {"user_id": user["id"], "product_id": product_id,
                      "last_clicked": datetime.now(timezone.utc).isoformat()}},
            upsert=True,
        )
    return {"ok": True}


# ---------- REVIEWS ----------
@api.get("/reviews")
async def list_reviews(product_id: Optional[str] = None, status: Optional[str] = "approved"):
    query: dict = {}
    if product_id:
        query["product_id"] = product_id
    if status and status != "all":
        query["status"] = status
    items = await db.reviews.find(query, {"_id": 0}).sort([("created_at", -1)]).to_list(200)
    return items


@api.post("/reviews")
async def create_review(payload: ReviewIn, user: dict = Depends(get_current_user)):
    product = await db.products.find_one({"id": payload.product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Produk tidak ditemukan")
    doc = {
        "id": str(uuid.uuid4()),
        "product_id": payload.product_id,
        "user_id": user["id"],
        "user_name": user.get("name", "Pengguna"),
        "rating": payload.rating,
        "comment": payload.comment,
        "status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.reviews.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.post("/reviews/{review_id}/approve")
async def approve_review(review_id: str, _: dict = Depends(get_admin_user)):
    await db.reviews.update_one({"id": review_id}, {"$set": {"status": "approved"}})
    return {"ok": True}


@api.post("/reviews/{review_id}/reject")
async def reject_review(review_id: str, _: dict = Depends(get_admin_user)):
    await db.reviews.update_one({"id": review_id}, {"$set": {"status": "rejected"}})
    return {"ok": True}


@api.delete("/reviews/{review_id}")
async def delete_review(review_id: str, _: dict = Depends(get_admin_user)):
    await db.reviews.delete_one({"id": review_id})
    return {"ok": True}


# ---------- WISHLIST ----------
@api.get("/wishlist")
async def get_wishlist(user: dict = Depends(get_current_user)):
    items = await db.wishlist.find({"user_id": user["id"]}, {"_id": 0}).to_list(200)
    slugs_or_ids = [w["product_id"] for w in items]
    products = await db.products.find({"id": {"$in": slugs_or_ids}}, {"_id": 0}).to_list(200)
    return products


@api.post("/wishlist/{product_id}")
async def add_wishlist(product_id: str, user: dict = Depends(get_current_user)):
    await db.wishlist.update_one(
        {"user_id": user["id"], "product_id": product_id},
        {"$set": {"user_id": user["id"], "product_id": product_id,
                  "created_at": datetime.now(timezone.utc).isoformat()}},
        upsert=True,
    )
    return {"ok": True}


@api.delete("/wishlist/{product_id}")
async def remove_wishlist(product_id: str, user: dict = Depends(get_current_user)):
    await db.wishlist.delete_one({"user_id": user["id"], "product_id": product_id})
    return {"ok": True}


# ---------- VIEW HISTORY ----------
@api.get("/history")
async def get_history(user: dict = Depends(get_current_user)):
    items = await db.view_history.find({"user_id": user["id"]}, {"_id": 0})\
        .sort([("last_clicked", -1)]).limit(30).to_list(30)
    pids = [h["product_id"] for h in items]
    products = await db.products.find({"id": {"$in": pids}}, {"_id": 0}).to_list(50)
    pmap = {p["id"]: p for p in products}
    return [{"product": pmap.get(h["product_id"]), "last_clicked": h["last_clicked"]}
            for h in items if pmap.get(h["product_id"])]


# ---------- BANNERS ----------
@api.get("/banners")
async def list_banners():
    items = await db.banners.find({"is_active": True}, {"_id": 0}).to_list(20)
    return items


@api.get("/banners/all")
async def list_all_banners(_: dict = Depends(get_admin_user)):
    items = await db.banners.find({}, {"_id": 0}).to_list(50)
    return items


@api.post("/banners")
async def create_banner(payload: BannerIn, _: dict = Depends(get_admin_user)):
    doc = {"id": str(uuid.uuid4()), **payload.model_dump(),
           "created_at": datetime.now(timezone.utc).isoformat()}
    await db.banners.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.put("/banners/{banner_id}")
async def update_banner(banner_id: str, payload: BannerIn, _: dict = Depends(get_admin_user)):
    await db.banners.update_one({"id": banner_id}, {"$set": payload.model_dump()})
    return {"ok": True}


@api.delete("/banners/{banner_id}")
async def delete_banner(banner_id: str, _: dict = Depends(get_admin_user)):
    await db.banners.delete_one({"id": banner_id})
    return {"ok": True}


# ---------- SITE CONTENT (CMS) ----------
@api.get("/content/{key}")
async def get_content(key: str):
    doc = await db.site_content.find_one({"key": key}, {"_id": 0})
    if not doc:
        return {"key": key, "value": {}}
    return doc


@api.put("/content/{key}")
async def update_content(key: str, payload: SiteContentIn, _: dict = Depends(get_admin_user)):
    await db.site_content.update_one(
        {"key": key},
        {"$set": {"key": key, "value": payload.value,
                  "updated_at": datetime.now(timezone.utc).isoformat()}},
        upsert=True,
    )
    return {"ok": True}


# ---------- USERS (admin) ----------
@api.get("/users")
async def list_users(_: dict = Depends(get_admin_user)):
    users = await db.users.find({}, {"_id": 0, "password_hash": 0}).to_list(500)
    return users


@api.put("/users/{user_id}/toggle")
async def toggle_user(user_id: str, _: dict = Depends(get_admin_user)):
    u = await db.users.find_one({"id": user_id})
    if not u:
        raise HTTPException(status_code=404, detail="User tidak ditemukan")
    new_active = not u.get("is_active", True)
    await db.users.update_one({"id": user_id}, {"$set": {"is_active": new_active}})
    return {"ok": True, "is_active": new_active}


# ---------- ANALYTICS ----------
@api.get("/analytics/overview")
async def analytics_overview(_: dict = Depends(get_admin_user)):
    total_products = await db.products.count_documents({})
    total_users = await db.users.count_documents({"role": "user"})
    total_reviews = await db.reviews.count_documents({})
    pending_reviews = await db.reviews.count_documents({"status": "pending"})
    top = await db.products.find({}, {"_id": 0, "id": 1, "name": 1, "click_count": 1, "images": 1})\
        .sort([("click_count", -1)]).limit(8).to_list(8)
    return {
        "total_products": total_products,
        "total_users": total_users,
        "total_reviews": total_reviews,
        "pending_reviews": pending_reviews,
        "top_products": top,
    }


# ---------- Include router ----------
app.include_router(api)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_origin_regex=".*",
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO,
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger("lina")


# ---------- Seeding ----------
async def seed():
    # Admin
    admin_email = os.environ.get("ADMIN_EMAIL", "lina@stickerstudio.com").lower()
    admin_password = os.environ.get("ADMIN_PASSWORD", "LinaAdmin123!")
    admin = await db.users.find_one({"email": admin_email})
    if not admin:
        await db.users.insert_one({
            "id": str(uuid.uuid4()),
            "email": admin_email,
            "name": os.environ.get("ADMIN_NAME", "Lina"),
            "password_hash": hash_password(admin_password),
            "role": "admin",
            "avatar_url": None,
            "provider": "local",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        logger.info("Seeded admin %s", admin_email)
    elif not verify_password(admin_password, admin.get("password_hash", "")):
        await db.users.update_one({"email": admin_email},
                                  {"$set": {"password_hash": hash_password(admin_password),
                                            "role": "admin"}})

    # Test user
    test_email = "user@stickerstudio.com"
    if not await db.users.find_one({"email": test_email}):
        await db.users.insert_one({
            "id": str(uuid.uuid4()),
            "email": test_email,
            "name": "Pengguna Demo",
            "password_hash": hash_password("User1234!"),
            "role": "user",
            "avatar_url": None,
            "provider": "local",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })

    # Categories
    cats = [
        {"slug": "cute", "name": "Cute & Pastel", "description": "Sticker imut & pastel untuk chat sehari-hari."},
        {"slug": "minimalis", "name": "Minimalis", "description": "Garis bersih, palet netral, simple & elegan."},
        {"slug": "bold", "name": "Bold & Playful", "description": "Warna berani, ekspresif, penuh karakter."},
        {"slug": "musiman", "name": "Tema Musiman", "description": "Edisi khusus: ramadhan, lebaran, natal, ultah."},
    ]
    for c in cats:
        await db.categories.update_one(
            {"slug": c["slug"]},
            {"$setOnInsert": {"id": str(uuid.uuid4()), **c,
                              "created_at": datetime.now(timezone.utc).isoformat()}},
            upsert=True,
        )

    # Products
    if await db.products.count_documents({}) == 0:
        img1 = "https://images.unsplash.com/photo-1614853035846-77b0a40a6b5c?w=800"
        img2 = "https://images.pexels.com/photos/30101197/pexels-photo-30101197.jpeg?w=800"
        img3 = "https://images.unsplash.com/photo-1564424367459-8dfaaf0bba6c?w=800"
        img4 = "https://images.unsplash.com/photo-1633113087824-aa3cc6d40a30?w=800"
        img5 = "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800"
        img6 = "https://images.unsplash.com/photo-1601225998165-c54a9b75d4ec?w=800"

        dummy = [
            ("kucing-lucu-pack", "Sticker Pack Kucing Lucu", "cute",
             "20 sticker kucing lucu dengan ekspresi gemas — cocok buat chat sehari-hari.",
             5000, [img1, img2], 20, "PNG", True),
            ("bunny-pastel", "Bunny Pastel Sticker", "cute",
             "16 sticker kelinci pastel dengan warna lembut & soft.",
             4500, [img2, img1], 16, "WEBP", True),
            ("minimal-line", "Minimal Line Daily", "minimalis",
             "24 sticker garis minimalis untuk balasan singkat profesional.",
             6000, [img3, img4], 24, "PNG", True),
            ("monoline-mood", "Monoline Mood Pack", "minimalis",
             "18 sticker monoline ekspresi mood harian.",
             5500, [img4, img3], 18, "PNG", False),
            ("bold-rage", "Bold Rage Reaction", "bold",
             "20 sticker reaction bold buat ekspresi ngegas (lucu).",
             5000, [img5, img6], 20, "PNG", True),
            ("party-confetti", "Party Confetti Set", "bold",
             "22 sticker pesta warna meriah, cocok buat ucapan ultah.",
             6500, [img6, img5], 22, "WEBP", False),
            ("ramadhan-soft", "Ramadhan Soft Greetings", "musiman",
             "15 sticker ucapan ramadhan & lebaran nuansa lembut.",
             5500, [img1, img3], 15, "PNG", True),
            ("natal-cozy", "Natal Cozy Pack", "musiman",
             "18 sticker natal hangat & cozy.",
             6000, [img4, img2], 18, "PNG", False),
            ("ultah-warm", "Ultah Warm Wishes", "musiman",
             "14 sticker ucapan ulang tahun nuansa hangat.",
             4500, [img5, img1], 14, "PNG", False),
            ("kucing-doodle", "Kucing Doodle Series", "cute",
             "20 sticker kucing doodle hand-drawn.",
             5000, [img2, img6], 20, "PNG", False),
            ("minimal-emoji", "Minimal Emoji Reply", "minimalis",
             "30 sticker mini emoji minimalis untuk balas cepat.",
             5500, [img3, img1], 30, "PNG", False),
            ("playful-faces", "Playful Faces Vol.1", "bold",
             "20 sticker wajah ekspresif bold & playful.",
             6000, [img6, img4], 20, "WEBP", True),
        ]
        for slug, name, cat, desc, price, imgs, count, fmt, feat in dummy:
            await db.products.insert_one({
                "id": str(uuid.uuid4()),
                "slug": slug, "name": name, "category_slug": cat,
                "description": desc, "price": price,
                "images": imgs, "sticker_count": count, "file_format": fmt,
                "is_featured": feat, "is_active": True,
                "shopee_url": "https://shopee.co.id/lianaapril840",
                "click_count": 0,
                "created_at": datetime.now(timezone.utc).isoformat(),
            })

    # Reviews (approved testimonials)
    if await db.reviews.count_documents({}) == 0:
        sample = await db.products.find({}, {"_id": 0}).limit(4).to_list(4)
        sample_users = [
            ("Aulia R.", 5, "Stikernya lucu banget, pas banget sama mood chat aku. Pengiriman juga cepat via Shopee chat."),
            ("Dimas P.", 5, "Kualitas gambar bagus, transparan rapi. Bisa langsung dipakai di WhatsApp."),
            ("Sasha L.", 4, "Suka banget sama style minimalisnya. Worth banget harganya."),
            ("Reza A.", 5, "Adminnya ramah, jelasin cara pasang sticker. Recommended!"),
        ]
        for i, p in enumerate(sample):
            n, r, c = sample_users[i % len(sample_users)]
            await db.reviews.insert_one({
                "id": str(uuid.uuid4()),
                "product_id": p["id"],
                "user_id": "seed",
                "user_name": n,
                "rating": r,
                "comment": c,
                "status": "approved",
                "created_at": datetime.now(timezone.utc).isoformat(),
            })

    # Banner
    if await db.banners.count_documents({}) == 0:
        await db.banners.insert_one({
            "id": str(uuid.uuid4()),
            "title": "Koleksi Baru: Cute & Pastel",
            "subtitle": "Sticker pack lembut untuk chat sehari-hari",
            "image_url": "https://images.pexels.com/photos/30101194/pexels-photo-30101194.jpeg?w=1200",
            "link_url": "/katalog?kategori=cute",
            "is_active": True,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })

    # Site content defaults
    defaults = {
        "home_hero": {
            "title": "Sticker digital buat ekspresi sehari-hari",
            "subtitle": "Koleksi sticker pack untuk WhatsApp, Telegram, Instagram & Discord — desain rapi, dikirim manual via Shopee.",
            "cta_label": "Lihat Semua Sticker",
        },
        "about": {
            "title": "Tentang Lina's Sticker Studio",
            "body": "Lina's Sticker Studio dibuat dari kecintaan sama hal-hal kecil yang bikin chat lebih hidup. Tiap sticker pack kami desain tangan, dengan perhatian ke detail dan ekspresi yang relate sama keseharian. Kami percaya sticker bukan cuma pelengkap — tapi cara kita ngomong tanpa kata."
        },
        "faq": {
            "items": [
                {"q": "Bagaimana cara membeli?", "a": "Pilih sticker pack favoritmu, klik tombol \"Beli di Shopee\", selesaikan pembayaran di Shopee. File sticker akan dikirim via Chat Shopee setelah pembayaran dikonfirmasi."},
                {"q": "Berapa lama file dikirim?", "a": "Biasanya dalam 1-6 jam setelah pembayaran dikonfirmasi (pada jam aktif). Di luar jam aktif bisa lebih lama."},
                {"q": "Format file apa yang didukung?", "a": "Sticker tersedia dalam format PNG atau WEBP transparan, siap pakai di WhatsApp, Telegram, Instagram & Discord."},
                {"q": "Bagaimana kalau ada komplain atau refund?", "a": "Karena pembayaran dilakukan di Shopee, kebijakan refund mengikuti aturan Shopee. Kamu bisa hubungi kami via Chat Shopee untuk komplain produk."},
                {"q": "Bisa request custom sticker?", "a": "Bisa! Kontak via Shopee chat untuk diskusi kebutuhan custom — biasanya butuh waktu 3-7 hari kerja."},
            ]
        },
        "contact": {
            "shopee_url": "https://shopee.co.id/lianaapril840",
            "whatsapp": "",
            "instagram": "@linasstickerstudio",
        },
    }
    for k, v in defaults.items():
        await db.site_content.update_one(
            {"key": k}, {"$setOnInsert": {"key": k, "value": v}}, upsert=True
        )

    # Indexes
    await db.users.create_index("email", unique=True)
    await db.products.create_index("slug", unique=True)
    await db.categories.create_index("slug", unique=True)


@app.on_event("startup")
async def on_startup():
    await seed()


@app.on_event("shutdown")
async def on_shutdown():
    client.close()
