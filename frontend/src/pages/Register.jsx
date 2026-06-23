import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { GoogleLogin } from '@react-oauth/google'
import { toast } from 'sonner'
import { useState } from 'react'

export default function Register() {
  const { register, googleLogin, formatApiErrorDetail } = useAuth()
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      await register(email, password, name)
      toast.success('Akun berhasil dibuat')
      nav('/dashboard')
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || err.message)
    } finally { setBusy(false) }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <h1 className="font-display text-3xl font-black">Buat akun</h1>
      <p className="text-sm text-gray-600 mt-1">Daftar untuk wishlist & review sticker.</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="name" className="text-sm font-medium">Nama</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full mt-1 px-4 h-11 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EE4D2D]/30 focus:border-[#EE4D2D]" />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full mt-1 px-4 h-11 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EE4D2D]/30 focus:border-[#EE4D2D]" />
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium">Password (min. 6 karakter)</label>
          <input id="password" type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full mt-1 px-4 h-11 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EE4D2D]/30 focus:border-[#EE4D2D]" />
        </div>
        <button type="submit" disabled={busy} className="w-full h-11 rounded-full bg-[#EE4D2D] text-white font-medium hover:bg-[#D74226] disabled:opacity-50">
          {busy ? 'Memuat...' : 'Daftar'}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
        <div className="relative flex justify-center text-xs"><span className="bg-[#FFFDF8] px-3 text-gray-500">atau</span></div>
      </div>

      <div className="flex justify-center">
        <GoogleLogin
          onSuccess={async (credentialResponse) => {
            try {
              await googleLogin(credentialResponse.credential)
              toast.success('Berhasil masuk dengan Google')
              nav('/dashboard')
            } catch (err) {
              toast.error(formatApiErrorDetail(err.response?.data?.detail) || 'Google login gagal')
            }
          }}
          onError={() => toast.error('Google login gagal')}
          theme="outline"
          size="large"
          width="100%"
          text="signup_with"
        />
      </div>

      <p className="text-sm text-gray-600 mt-6 text-center">
        Sudah punya akun? <Link to="/login" className="text-[#EE4D2D] font-bold">Masuk</Link>
      </p>
    </div>
  )
}
