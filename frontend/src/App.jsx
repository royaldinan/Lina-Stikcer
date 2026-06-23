import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/lib/auth'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ProtectedRoute } from '@/components/ProtectedRoute'

import Home from '@/pages/Home'
import Catalog from '@/pages/Catalog'
import ProductDetail from '@/pages/ProductDetail'
import About from '@/pages/About'
import Faq from '@/pages/Faq'
import Contact from '@/pages/Contact'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import NotFound from '@/pages/NotFound'

import DashboardLayout from '@/pages/dashboard/DashboardLayout'
import Profile from '@/pages/dashboard/Profile'
import Wishlist from '@/pages/dashboard/Wishlist'
import History from '@/pages/dashboard/History'

import AdminLayout from '@/pages/admin/AdminLayout'
import AdminOverview from '@/pages/admin/AdminOverview'
import AdminProducts from '@/pages/admin/AdminProducts'
import AdminCategories from '@/pages/admin/AdminCategories'
import AdminBanners from '@/pages/admin/AdminBanners'
import AdminReviews from '@/pages/admin/AdminReviews'
import AdminContent from '@/pages/admin/AdminContent'
import AdminUsers from '@/pages/admin/AdminUsers'

function SiteShell({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <SiteShell>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/katalog" element={<Catalog />} />
            <Route path="/produk/:slug" element={<ProductDetail />} />
            <Route path="/tentang" element={<About />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/kontak" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<Profile />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="riwayat" element={<History />} />
            </Route>

            <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminLayout /></ProtectedRoute>}>
              <Route index element={<AdminOverview />} />
              <Route path="produk" element={<AdminProducts />} />
              <Route path="kategori" element={<AdminCategories />} />
              <Route path="banner" element={<AdminBanners />} />
              <Route path="review" element={<AdminReviews />} />
              <Route path="konten" element={<AdminContent />} />
              <Route path="user" element={<AdminUsers />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </SiteShell>
        <Toaster position="top-center" richColors />
      </BrowserRouter>
    </AuthProvider>
  )
}
