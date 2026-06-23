import api from '../../lib/api'
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { useState, useEffect } from 'react'

export default function AdminCategories() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ name: '', slug: '', description: '' })
  const load = () => api.get('/categories').then((r) => setItems(r.data))
  useEffect(() => { load() }, [])

  const create = async (e) => {
    e.preventDefault()
    try { await api.post('/categories', form); toast.success('Kategori dibuat'); setForm({ name: '', slug: '', description: '' }); load() }
    catch (err) { toast.error(err.response?.data?.detail || 'Gagal') }
  }
  const remove = async (id) => { if (!window.confirm('Hapus?')) return; await api.delete(`/categories/${id}`); load() }

  return (
    <div className="grid lg:grid-cols-[1fr_300px] gap-6">
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 text-left">
            <tr><th className="p-3">Nama</th><th className="p-3">Slug</th><th className="p-3" /></tr>
          </thead>
          <tbody>{items.map((c) => (
            <tr key={c.id} className="border-t border-gray-100"><td className="p-3 font-medium">{c.name}</td><td className="p-3"><code className="text-xs">{c.slug}</code></td>
              <td className="p-3 text-right"><button onClick={() => remove(c.id)} className="p-2 hover:bg-gray-100 rounded-full text-red-600"><Trash2 size={14} /></button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <form onSubmit={create} className="bg-white border border-gray-100 rounded-2xl p-5 h-fit space-y-3">
        <h3 className="font-display font-bold">Tambah Kategori</h3>
        <input placeholder="Nama" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
        <input placeholder="slug-unik" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })} required className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
        <input placeholder="Deskripsi (opsional)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" />
        <button type="submit" className="w-full py-2 rounded-full bg-[#EE4D2D] text-white font-medium hover:bg-[#D74226]">Buat</button>
      </form>
    </div>
  )
}
