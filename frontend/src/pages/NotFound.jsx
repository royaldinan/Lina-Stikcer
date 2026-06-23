import { Link } from 'react-router-dom'
import { Home as HomeIcon } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#FFB6A3] to-[#D6CDEA]" />
        <h1 className="font-display text-5xl font-black mt-6">404</h1>
        <p className="text-gray-600 mt-2">Halaman yang kamu cari nggak ada. Mungkin sticker-nya udah pindah rak ✨</p>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#EE4D2D] text-white px-6 py-3 font-medium hover:bg-[#D74226]">
          <HomeIcon size={16} /> Kembali ke Beranda
        </Link>
      </div>
    </div>
  )
}
