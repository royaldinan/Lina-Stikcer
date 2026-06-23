import { useAuth } from '../../lib/auth'

export default function Profile() {
  const { user } = useAuth()
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6">
      <h2 className="font-display text-xl font-bold mb-4">Informasi Akun</h2>
      <dl className="grid sm:grid-cols-2 gap-4 text-sm">
        <div><dt className="text-gray-500 text-xs">Nama</dt><dd className="font-medium">{user?.name}</dd></div>
        <div><dt className="text-gray-500 text-xs">Email</dt><dd className="font-medium">{user?.email}</dd></div>
        <div><dt className="text-gray-500 text-xs">Role</dt><dd className="font-medium capitalize">{user?.role}</dd></div>
        <div><dt className="text-gray-500 text-xs">Bergabung</dt><dd className="font-medium">{user?.created_at?.slice(0, 10)}</dd></div>
      </dl>
    </div>
  )
}
