# PROMPT UNTUK EMERGENT.SH — WEBSITE "LINA'S STICKER STUDIO"

## CATATAN PENTING SOAL EFISIENSI (BACA DULU SEBELUM MULAI BUILD)

Tolong kerjakan project ini **seefisien mungkin** dari segi penggunaan resource/token, karena ini akun dengan kuota terbatas. Beberapa hal yang harus diperhatikan:

- **Jangan generate fitur di luar yang diminta di prompt ini.** Tidak perlu menambahkan fitur ekstra yang tidak disebutkan (misalnya sistem chat real-time, payment gateway, multi-bahasa, dark mode, dsb) meskipun terasa "bagus untuk ditambahkan" — fokus hanya pada scope yang dijelaskan di bawah.
- **Bangun secara bertahap dan terstruktur, bukan coba-coba berulang.** Rencanakan struktur file/folder dan skema database di awal sebelum mulai menulis kode, supaya tidak perlu banyak revisi besar di tengah jalan yang membuang-buang proses generate ulang.
- **Jangan generate ulang seluruh file hanya untuk perubahan kecil.** Kalau ada revisi, edit bagian yang relevan saja, bukan menulis ulang seluruh project dari awal.
- **Prioritaskan menyelesaikan fitur inti (MVP) dengan baik dan stabil dulu**, urutannya: (1) struktur halaman & navigasi dasar, (2) sistem produk & katalog, (3) autentikasi & role admin/user, (4) dashboard admin, (5) dashboard user, (6) animasi & polish visual di akhir. Jangan loncat-loncat mengerjakan semua bagian sekaligus secara paralel jika itu menyebabkan proses jadi lebih berat.
- **Gunakan komponen yang reusable** (misalnya satu komponen kartu produk yang dipakai ulang di banyak halaman) daripada menulis kode terpisah-pisah yang mirip-mirip di banyak tempat, supaya project lebih ringkas dan proses generate-nya tidak boros.
- Jika ragu dengan suatu detail kecil yang tidak krusial, ambil keputusan desain yang masuk akal sendiri (sesuai prinsip umum di prompt ini) daripada bertanya balik berkali-kali atau membuat banyak variasi pilihan — ini untuk menghemat proses bolak-balik.

---

Buatkan saya sebuah website e-commerce digital bernama **"Lina's Sticker Studio"**, toko online yang menjual produk digital berupa **sticker digital** (untuk WhatsApp, Telegram, Instagram, Discord, dan platform chat lainnya). Website ini **TIDAK memiliki sistem pembayaran sendiri** — setiap produk akan mengarahkan pembeli ke listing produk yang sesuai di toko Shopee resmi kami (username Shopee: `lianaapril840`). Jadi peran website ini adalah sebagai **katalog premium / landing page produk** yang profesional, elegan, dan dipercaya, lalu mengarahkan transaksi ke Shopee.

Desainnya harus terasa **setara dengan toko digital resmi profesional** (seperti landing page brand-brand kreator digital atau studio desain kecil yang niat), tapi tetap **simpel, tidak berlebihan (tidak lebay), dan tidak terlalu ramai**. Kesan yang ingin dibangun: **terpercaya, modern, hangat, dan rapi.**

---

## 1. KONSEP & BRANDING

- **Nama brand:** Lina's Sticker Studio
- **Tagline (boleh disesuaikan/diperhalus):** "Sticker digital buat ekspresi sehari-hari" atau semacamnya — singkat, hangat, tidak kaku.
- **Gaya visual produk:** Campuran berbagai gaya (cute/pastel, minimalis, dan bold/playful sekaligus) — jadi desain UI website harus **netral dan fleksibel**, bisa menampung produk dengan gaya visual yang beragam tanpa terlihat tabrakan. Saran: gunakan background putih/netral/soft sebagai kanvas utama, biarkan warna-warni datang dari foto/preview produk itu sendiri, bukan dari elemen UI yang terlalu mencolok.
- **Mood keseluruhan:** Premium tapi approachable. Pikirkan referensi seperti landing page studio kreator digital kecil yang sudah established — bukan marketplace besar yang ramai, tapi juga bukan halaman amatir yang asal jadi.
- **Tone bahasa di seluruh teks website:** Bahasa Indonesia santai-profesional (tidak terlalu formal kaku, tidak juga terlalu gaul), ramah, jelas, langsung ke poin.

---

## 2. SIFAT WEBSITE: KATALOG, BUKAN TOKO TRANSAKSI LANGSUNG

Ini poin paling penting yang membedakan website ini dari toko online pada umumnya:

- **Tidak ada keranjang belanja dengan checkout pembayaran di website ini.**
- Setiap halaman produk punya tombol jelas seperti **"Beli di Shopee"** yang mengarahkan (link keluar/`target="_blank"`) ke listing produk terkait di toko Shopee `lianaapril840`.
- Karena ini tidak masuk kategori produk digital otomatis Shopee (seperti pulsa/voucher), pengiriman file sticker biasanya dilakukan **manual melalui fitur Chat Shopee setelah pembayaran dikonfirmasi**. Maka di setiap halaman produk dan di halaman FAQ, **WAJIB ada penjelasan jelas tentang cara kerja pembelian**, kira-kira begini alurnya (boleh dipercantik bahasanya, tapi info wajib ada):
  1. Pilih sticker pack yang disuka di website.
  2. Klik tombol "Beli di Shopee" → diarahkan ke listing produk di Shopee.
  3. Selesaikan pembayaran di Shopee seperti biasa.
  4. Setelah pembayaran dikonfirmasi, file sticker akan dikirimkan melalui Chat Shopee (atau cara pengiriman lain yang berlaku, sesuaikan saat development jika ada info lebih lanjut).
  5. Sertakan estimasi waktu pengiriman file (misal: "dikirim dalam waktu 1-6 jam" — bisa dijadikan placeholder yang nanti gampang diedit admin).
- Tambahkan badge kecil di kartu produk semacam **"Pembayaran aman via Shopee"** untuk membangun trust, karena pembayaran tidak terjadi di web ini.

---

## 3. STRUKTUR HALAMAN (SITEMAP)

### A. Halaman Beranda (Home)
- Hero section: nama brand, tagline, CTA utama ("Lihat Semua Sticker" atau "Jelajahi Koleksi").
- Section "Kategori Populer" (misal: Cute, Minimalis, Bold/Playful, Tema Musiman, dll — kategori ini harus bisa diedit/ditambah admin).
- Section "Produk Terbaru" / "Best Seller" — grid kartu produk.
- Section testimoni/ulasan pembeli (untuk trust signal, karena tidak ada bukti transaksi langsung di web).
- Section "Cara Beli" singkat (ringkasan dari alur di poin 2, dengan ikon-ikon sederhana per langkah).
- Footer: link toko Shopee resmi, social media, kontak, copyright.

### B. Halaman Katalog/Koleksi Produk
- Grid produk dengan filter (berdasarkan kategori/gaya visual, harga, terbaru/terlaris).
- Search bar untuk cari produk.
- Setiap kartu produk menampilkan: thumbnail/preview sticker, nama produk, harga (estimasi, karena harga final di Shopee), badge kategori, rating (jika ada).

### C. Halaman Detail Produk
- Galeri preview sticker (carousel/grid gambar — idealnya bisa lihat beberapa contoh sticker dalam satu pack).
- Nama produk, deskripsi, jumlah sticker dalam pack, format file (PNG/WEBP/animated, dll — buat field ini fleksibel di admin).
- Harga.
- Tombol besar **"Beli di Shopee"** (mengarah ke link Shopee spesifik produk tersebut).
- Section "Cara Penggunaan" (instruksi pakai sticker di WhatsApp/Telegram/dll, generik).
- Section review/rating dari pembeli (bisa disinkronkan manual oleh admin, atau jadi review internal di web, bukan review Shopee asli — jelaskan ini sebagai testimoni terpisah).
- Produk terkait/serupa di bagian bawah.

### D. Halaman "Tentang Kami"
- Cerita singkat tentang Lina's Sticker Studio, siapa di baliknya, kenapa bikin sticker digital.

### E. Halaman FAQ
- Pertanyaan seputar: cara beli, cara terima file setelah bayar, format file yang didukung, kebijakan refund/komplain (arahkan ke kebijakan Shopee karena transaksi terjadi di sana), boleh request custom sticker atau tidak, dll.

### F. Halaman Kontak
- Form kontak sederhana atau link langsung ke WhatsApp/Instagram/Shopee chat.

### G. Halaman Login & Register
- Form login dan register standar (email + password, atau opsional tambahkan login Google).
- Setelah login, user diarahkan ke dashboard sesuai role (admin atau pelanggan biasa).

### H. Dashboard Pelanggan (User biasa)
- Profil akun (edit nama, email, foto profil, dll).
- **Wishlist** — simpan produk favorit untuk dilihat lagi nanti.
- **Riwayat aktivitas** — riwayat produk yang pernah dilihat/diklik "Beli di Shopee" (untuk personalisasi, bukan riwayat transaksi karena transaksi ada di Shopee).
- Bisa menulis **review/testimoni** untuk produk yang sudah dibeli (review ini tampil di halaman produk, sebagai trust signal tambahan untuk pengunjung lain — bisa pakai sistem moderasi sederhana, di mana review baru perlu di-approve admin dulu sebelum tampil publik).
- Notifikasi sederhana (misal: promo baru, produk baru rilis).

### I. Dashboard Admin (Lina)
- **Kelola Produk:** tambah/edit/hapus produk (nama, harga, deskripsi, kategori, gambar/preview, link Shopee tujuan, status stok/tersedia atau tidak).
- **Kelola Kategori:** tambah/edit/hapus kategori produk.
- **Kelola Konten Halaman:** bisa edit teks di Beranda (hero, tagline), Tentang Kami, FAQ, tanpa perlu coding (semacam CMS sederhana).
- **Kelola Review/Testimoni:** approve/reject review yang masuk dari user sebelum tayang ke publik.
- **Kelola Banner/Promo:** upload banner promosi yang muncul di beranda.
- **Lihat statistik sederhana:** jumlah klik "Beli di Shopee" per produk (untuk analitik produk mana yang paling diminati, karena tidak ada data transaksi langsung).
- **Kelola User:** lihat daftar user terdaftar (read-only atau bisa nonaktifkan akun jika perlu).

---

## 4. SISTEM AKUN & ROLE

- **Guest (tanpa login):** bisa browsing semua produk, lihat detail produk, baca review, klik "Beli di Shopee". Tidak bisa wishlist atau menulis review.
- **User/Pelanggan (login):** semua hak guest, ditambah wishlist, riwayat, profil, dan bisa menulis review/testimoni (dengan moderasi admin).
- **Admin (Lina):** akses penuh ke dashboard admin seperti dijelaskan di atas, ditambah semua hak user biasa.
- Pastikan ada role-based access control yang jelas — user biasa **tidak boleh** bisa mengakses fitur edit konten/produk meskipun mencoba mengakses URL admin secara langsung.

---

## 5. DESAIN VISUAL & UX

- **Palet warna:** netral/soft sebagai dasar (putih, krem, abu muda, atau pastel lembut) supaya bisa menampung produk dengan gaya visual yang beragam (cute, minimalis, bold) tanpa terlihat bertabrakan. Warna aksen brand boleh 1-2 warna saja (misal pastel pink/lavender/peach) untuk tombol CTA dan highlight, agar tetap terasa personal tanpa berlebihan.
- **Tipografi:** font yang clean dan mudah dibaca, dengan satu font sedikit lebih playful/rounded untuk judul/heading (mencerminkan produk sticker yang playful), dan font sans-serif standar untuk body text agar tetap profesional.
- **Layout:** grid produk rapi, banyak whitespace, tidak terlalu padat. Hindari elemen dekoratif berlebihan — fokus ke foto/preview produk sebagai elemen visual utama (sesuai prinsip: produk visual harus jadi pusat perhatian, bukan UI-nya).
- **Mobile-first / fully responsive** — mayoritas calon pembeli sticker kemungkinan besar mengakses dari HP, jadi tampilan mobile harus mendapat perhatian penuh, bukan sekadar menyesuaikan dari versi desktop.
- **Navigasi simpel:** navbar dengan menu utama (Beranda, Koleksi, Tentang, FAQ, Kontak), ikon search, ikon akun/login, ikon wishlist.
- **Call-to-action yang jelas dan konsisten:** tombol "Beli di Shopee" harus selalu mudah ditemukan di setiap halaman produk, dengan warna yang kontras dan mencolok (tapi tetap senada dengan palet keseluruhan), idealnya menggunakan warna oranye khas Shopee sebagai cue visual familiar bagi pembeli.
- **Trust signal harus terlihat jelas dan tidak tersembunyi:** rating/review, badge "Pembayaran Aman via Shopee", jumlah produk terjual (jika datanya ada), karena di sinilah pengganti rasa aman yang biasanya didapat dari checkout di web sendiri.
- **Loading cepat, gambar produk dioptimasi** — karena sticker adalah produk visual, kualitas gambar harus tinggi tapi tetap dikompresi supaya halaman tidak lambat.

### Animasi & Micro-interaction (Penting untuk Kesan Premium)

Tambahkan animasi-animasi halus (subtle) di seluruh website — bukan animasi besar/mencolok, tapi micro-interaction yang bikin website terasa "hidup" dan premium. Detail seperti ini yang biasanya membedakan website terlihat profesional vs terlihat template biasa. Contoh yang wajib diterapkan:

- **Hover effect pada kartu produk:** sedikit zoom-in pada gambar produk (scale 1.03-1.05) dengan transisi smooth (`ease-in-out`, durasi sekitar 200-300ms), ditambah shadow yang sedikit lebih tebal saat di-hover, agar kartu terasa "terangkat".
- **Hover effect pada tombol:** perubahan warna halus, sedikit scale-up, atau efek ripple/glow tipis saat tombol (terutama "Beli di Shopee") di-hover, supaya terasa interaktif dan mengundang klik.
- **Transisi antar halaman:** fade-in/fade-out halus saat pindah halaman (bukan transisi yang tiba-tiba/kasar), menggunakan animasi standar seperti dari Framer Motion (untuk React/Next.js) agar terasa mulus.
- **Skeleton loading / shimmer effect:** saat data produk sedang dimuat dari database, tampilkan skeleton placeholder dengan efek shimmer (bukan spinner polos), supaya terasa modern dan tidak ada "lompatan" konten yang kasar saat data muncul.
- **Scroll animation:** elemen-elemen di halaman (terutama di Beranda) muncul dengan animasi fade-up halus saat di-scroll ke posisinya (intersection observer / efek "reveal on scroll"), tidak semua muncul sekaligus secara statis.
- **Animasi pada ikon wishlist:** efek kecil (misalnya sedikit "bounce" atau perubahan warna icon hati) saat user menambahkan produk ke wishlist, untuk memberi feedback visual instan.
- **Loading state pada tombol saat submit form** (misalnya saat login/register/menulis review): tombol berubah jadi spinner kecil/teks "Memuat..." agar user tahu aksinya sedang diproses, bukan diam tanpa respons.
- **Catatan penting:** semua animasi ini harus terasa **halus dan cepat (tidak lebih dari 300-400ms)**, tidak mengganggu, dan tidak memperlambat performa website. Tujuannya membuat experience terasa premium dan modern, bukan membuat website terasa "berat" atau norak dengan animasi berlebihan.

### Placeholder Konten Sementara

Karena produk asli (foto sticker, harga final, link Shopee per produk) belum semuanya siap saat development, isi website dengan **placeholder/dummy content yang realistis** terlebih dahulu, supaya tampilan sudah bisa dinilai secara visual:

- Gunakan **foto-foto mockup/contoh sticker digital** (bisa dari stock asset gratis, AI-generated placeholder, atau ilustrasi sticker generik) untuk mengisi semua slot gambar produk di kartu produk, galeri detail produk, dan banner promo — jangan biarkan ada kotak kosong/ikon broken-image.
- Isi minimal 8-12 produk dummy dengan variasi kategori (cute, minimalis, bold/playful) agar grid katalog terlihat penuh dan layout bisa dievaluasi dengan baik.
- Isi nama produk, deskripsi, dan harga dengan data dummy yang masuk akal (bukan "Lorem Ipsum", tapi teks dummy yang relevan dengan konteks sticker, misalnya "Sticker Pack Kucing Lucu — 20 Sticker", harga estimasi seperti "Rp 5.000").
- Isi 3-5 testimoni/review dummy yang realistis di halaman produk dan beranda.
- Semua placeholder ini harus **mudah diganti oleh admin** lewat dashboard admin nantinya (bukan hardcoded di kode), supaya saat Lina sudah punya foto produk asli, dia tinggal upload ulang tanpa perlu development ulang.

---

## 6. TECH STACK & KEBUTUHAN TEKNIS

Gunakan stack berikut, karena kombinasi ini paling mudah untuk di-deploy gratis setelah development selesai (tetap harus menghasilkan kualitas akhir yang sama bagusnya, profesional, dan production-ready):

- **Frontend:** React (Next.js direkomendasikan, karena SEO-friendly lewat server-side rendering, dan mudah dihosting gratis di platform seperti Vercel). Styling menggunakan Tailwind CSS agar konsisten dan ringan.
- **Backend:** Node.js (Express atau Next.js API routes/server actions juga boleh, supaya frontend-backend bisa dijadikan satu project saja agar lebih mudah saat deployment).
- **Database:** PostgreSQL atau MongoDB — pilih yang paling natural untuk stack di atas. Jika MongoDB, gunakan struktur skema yang jelas; jika PostgreSQL, gunakan ORM seperti Prisma agar mudah dikelola.
- **Autentikasi:** gunakan library auth yang aman dan teruji (misalnya NextAuth.js/Auth.js untuk ekosistem Next.js), dengan hashed password, session/token-based auth, dan role-based access control (admin vs user) yang ketat di level middleware/route, bukan hanya disembunyikan di UI.
- **Upload gambar:** dukung multiple images per produk untuk galeri preview, disimpan di layanan storage yang mudah diintegrasikan (misalnya Cloudinary versi gratis, atau alternatif lain yang gratis dan ringan) agar tidak membebani database dan tetap cepat diakses.
- Struktur database minimal mencakup: tabel/koleksi Produk, Kategori, User, Review, Wishlist, Banner/Promo, dan log klik "Beli di Shopee" (untuk analitik sederhana).
- SEO-friendly (meta title/description per halaman produk, agar mudah ditemukan di Google).
- Sertakan halaman 404 yang sesuai dengan branding (tidak generik).
- **Pastikan project terstruktur rapi dan bisa di-push ke satu repository GitHub**, karena nantinya akan di-deploy menggunakan platform hosting gratis yang terintegrasi langsung dengan GitHub (misalnya Vercel untuk frontend Next.js, dan Render untuk backend+database jika dipisah, atau platform serupa). Jadi pastikan ada file konfigurasi environment variable (`.env.example`) yang jelas agar mudah saat setup di platform hosting.

---

## 7. HAL YANG SEBAIKNYA DIHINDARI

- Jangan buat desain yang terlalu ramai dengan banyak animasi/efek berlebihan — ingat, target kesan: profesional, elegan, tidak lebay.
- Jangan buat alur "Beli di Shopee" jadi membingungkan — harus 1-2 klik saja dari halaman produk ke listing Shopee terkait.
- Jangan lupa menjelaskan dengan jelas di FAQ dan halaman produk bahwa **proses pengiriman file sticker terjadi setelah pembayaran via Chat Shopee**, supaya pembeli tidak bingung kenapa tidak ada link download otomatis di web ini.
- Jangan membuat sistem checkout/keranjang belanja dengan pembayaran apa pun di website ini — fungsinya murni katalog + pengarah ke Shopee.

---

## 8. CATATAN TAMBAHAN UNTUK DEVELOPMENT

- Untuk tahap awal, link Shopee tujuan bisa di-set per produk secara manual oleh admin lewat dashboard (field URL di form tambah/edit produk), karena saat ini produk-produk akan didaftarkan satu per satu di satu toko Shopee yang sama (`lianaapril840`), namun dengan listing/URL produk yang berbeda-beda.
- Harga yang ditampilkan di website adalah estimasi/referensi — harga final dan proses pembayaran sepenuhnya terjadi di Shopee, sehingga sebaiknya ada disclaimer kecil semacam "Harga dapat berubah sesuai promo di Shopee" di halaman produk.
- Buatlah website ini terasa seperti brand resmi yang sudah berjalan, bukan project pribadi/coba-coba — ini penting untuk membangun kepercayaan pembeli baru.

---

**Singkatnya:** Buat saya website katalog produk digital sticker yang elegan, profesional, dan dinamis (dengan database, login, role admin/user) untuk brand "Lina's Sticker Studio", di mana setiap produk diarahkan ke pembelian di toko Shopee `lianaapril840`, lengkap dengan dashboard admin untuk kelola produk/konten dan dashboard user untuk wishlist/review/riwayat. Gunakan stack Next.js + Tailwind CSS + database (PostgreSQL/Prisma atau MongoDB) + autentikasi role-based, dengan animasi micro-interaction halus di seluruh halaman, dan isi dulu dengan placeholder foto mockup sticker serta data dummy yang realistis sebelum nanti diganti dengan konten asli.

---

## 9. PERSIAPAN UNTUK DEPLOYMENT GRATIS (WAJIB DISIAPKAN DALAM PROJECT)

Karena website ini akan dihosting menggunakan layanan **gratis**, tolong siapkan project dengan struktur dan konfigurasi yang sudah siap untuk dideploy ke platform berikut, tanpa perlu restrukturisasi besar lagi setelah project selesai:

- **Frontend (Next.js) disiapkan untuk deploy ke Vercel** — pastikan project bisa langsung di-deploy ke Vercel tanpa konfigurasi tambahan yang rumit (Vercel native mendukung Next.js). Sertakan file konfigurasi yang relevan jika diperlukan (misalnya `vercel.json` jika ada kebutuhan khusus, atau cukup struktur default Next.js yang memang auto-terdeteksi Vercel).
- **Backend & database disiapkan untuk deploy ke Render** — jika backend dipisah dari frontend (misalnya menggunakan Express terpisah), sertakan `Dockerfile` atau konfigurasi start command yang jelas agar mudah dideploy sebagai Web Service di Render. Jika backend menyatu dengan Next.js (API routes/server actions), pastikan bagian ini tetap bisa berjalan baik di Vercel (untuk fungsi ringan) maupun di Render (jika butuh proses yang lebih berat/long-running).
- **Database menggunakan PostgreSQL atau MongoDB yang compatible dengan layanan gratis**, yaitu Render PostgreSQL (free tier) atau MongoDB Atlas (free tier ~512MB). Pastikan koneksi database menggunakan environment variable (`DATABASE_URL` atau `MONGODB_URI`), jangan di-hardcode di kode, supaya tinggal diisi sesuai kredensial dari platform hosting yang dipilih nanti.
- **Sertakan file `.env.example`** yang mencantumkan semua environment variable yang dibutuhkan project (database URL, auth secret, storage API key, dll), supaya saat setup di Vercel/Render tinggal mengisi value-nya tanpa perlu menebak-nebak variable apa saja yang diperlukan.
- **Sertakan instruksi/README singkat** di dalam project tentang cara deploy: langkah push ke GitHub, lalu hubungkan repository ke Vercel (untuk frontend) dan ke Render (untuk backend+database jika dipisah), termasuk environment variable apa yang perlu diisi di masing-masing platform.
- Pastikan project menggunakan **satu repository GitHub** yang terstruktur rapi (folder frontend dan backend terpisah dengan jelas jika memang dipisah), karena baik Vercel maupun Render melakukan auto-deploy langsung dari GitHub setiap kali ada push baru.
- Hindari dependency atau library yang berbayar/butuh API key premium untuk fitur inti (seperti storage gambar) — gunakan opsi yang punya free tier yang cukup besar (misalnya Cloudinary free tier) agar project benar-benar bisa dijalankan dengan biaya $0/bulan di awal.
