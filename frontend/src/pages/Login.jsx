import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { GoogleLogin } from '@react-oauth/google'
import { toast } from 'sonner'
import { useState } from 'react'

export default function Login() {
  const { login, googleLogin, formatApiErrorDetail } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const u = await login(email, password)
      toast.success('Berhasil masuk')
      nav(u.role === 'admin' ? '/admin' : '/dashboard')
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || err.message)
    } finally { setBusy(false) }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <h1 className="font-display text-3xl font-black">Masuk</h1>
      <p className="text-sm text-gray-600 mt-1">Selamat datang kembali ✨</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full mt-1 px-4 h-11 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EE4D2D]/30 focus:border-[#EE4D2D]" />
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full mt-1 px-4 h-11 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EE4D2D]/30 focus:border-[#EE4D2D]" />
        </div>
        <button type="submit" disabled={busy} className="w-full h-11 rounded-full bg-[#EE4D2D] text-white font-medium hover:bg-[#D74226] disabled:opacity-50">
          {busy ? 'Memuat...' : 'Masuk'}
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
              const u = await googleLogin(credentialResponse.credential)
              toast.success('Berhasil masuk dengan Google')
              nav(u.role === 'admin' ? '/admin' : '/dashboard')
            } catch (err) {
              toast.error(formatApiErrorDetail(err.response?.data?.detail) || 'Google login gagal')
            }
          }}
          onError={() => toast.error('Google login gagal')}
          theme="outline"
          size="large"
          width="100%"
          text="signin_with"
        />
      </div>

      <p className="text-sm text-gray-600 mt-6 text-center">
        Belum punya akun? <Link to="/register" className="text-[#EE4D2D] font-bold">Daftar</Link>
      </p>
    </div>
  )
}
