import { Link } from 'react-router-dom'
import { SiShopee, SiInstagram, SiWhatsapp } from 'react-icons/si'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gray-200 bg-[#F9F9FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block w-9 h-9 rounded-full bg-gradient-to-br from-[#FFB6A3] to-[#D6CDEA]" />
            <span className="font-display font-extrabold">Lina&apos;s Sticker Studio</span>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Sticker digital buat ekspresi sehari-hari. Pembayaran aman via Shopee.
          </p>
        </div>
        <div>
          <h4 className="font-display font-bold mb-3 text-sm">Jelajahi</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/katalog" className="hover:text-gray-900">Koleksi</Link></li>
            <li><Link to="/tentang" className="hover:text-gray-900">Tentang Kami</Link></li>
            <li><Link to="/faq" className="hover:text-gray-900">FAQ</Link></li>
            <li><Link to="/kontak" className="hover:text-gray-900">Kontak</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold mb-3 text-sm">Bantuan</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/faq" className="hover:text-gray-900">Cara Beli</Link></li>
            <li><Link to="/faq" className="hover:text-gray-900">Pengiriman File</Link></li>
            <li><Link to="/faq" className="hover:text-gray-900">Kebijakan Refund</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold mb-3 text-sm">Ikuti Kami</h4>
          <div className="flex gap-3">
            <a href="https://shopee.co.id/lianaapril840" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#EE4D2D] text-white flex items-center justify-center hover:bg-[#D74226]">
              <SiShopee />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50">
              <SiInstagram />
            </a>
            <a href="https://wa.me/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50">
              <SiWhatsapp />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-gray-500 text-center">
          © {new Date().getFullYear()} Lina&apos;s Sticker Studio. Semua hak cipta dilindungi.
        </div>
      </div>
    </footer>
  )
}
