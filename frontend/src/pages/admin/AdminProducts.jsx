import api from '../../lib/api'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { useState, useEffect } from 'react'

const empty = {
  name: '', slug: '', description: '', price: 5000,
  category_slug: '', images: [''], shopee_url: 'https://shopee.co.id/lianaapril840',
  sticker_count: 20, file_format: 'PNG', is_featured: false, is_active: true,
}

export default function AdminProducts() {
  const [items, setItems] = useState([])
  const [cats, setCats] = useState([])
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)

  const load = async () => {
    const [p, c] = await Promise.all([api.get('/products', { params: { limit: 100 } }), api.get('/categories')])
    setItems(p.data); setCats(c.data)
    if (c.data[0] && !form.category_slug) setForm((f) => ({ ...f, category_slug: c.data[0].slug }))
  }
  useEffect(() => { load() }, [])

  const startCreate = () => { setEditingId(null); setForm({ ...empty, category_slug: cats[0]?.slug || '' }); setOpen(true) }
  const startEdit = (p) => { setEditingId(p.id); setForm({ ...p, images: p.images?.length ? p.images : [''] }); setOpen(true) }

  const save = async () => {
    try {
      const payload = { ...form, images: form.images.filter(Boolean) }
      if (editingId) await api.put(`/products/${editingId}`, payload)
      else await api.post('/products', payload)
      toast.success(editingId ? 'Produk diperbarui' : 'Produk dibuat')
      setOpen(false); load()
    } catch (e) { toast.error(e.response?.data?.detail || 'Gagal menyimpan') }
  }

  const remove = async (id) => { if (!window.confirm('Hapus produk ini?')) return; await api.delete(`/products/${id}`); toast.success('Produk dihapus'); load() }
  const updateImg = (i, v) => { const imgs = [...form.images]; imgs[i] = v; setForm({ ...form, images: imgs }) }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl font-bold">Kelola Produk ({items.length})</h2>
        <button onClick={startCreate} className="rounded-full bg-[#EE4D2D] text-white px-4 py-2 text-sm font-medium flex items-center gap-1 hover:bg-[#D74226]"><Plus size={16} /> Tambah</button>
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase tracking-wider text-gray-500">
            <tr><th className="p-3">Produk</th><th className="p-3 hidden md:table-cell">Kategori</th><th className="p-3">Harga</th><th className="p-3 hidden md:table-cell">Klik</th><th className="p-3" /></tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id} className="border-t border-gray-100">
                <td className="p-3"><div className="flex items-center gap-3"><img src={p.images?.[0]} alt="" className="w-10 h-10 rounded-lg object-cover" /><div><div className="font-medium">{p.name}</div><div className="text-xs text-gray-500">{p.slug}</div></div></div></td>
                <td className="p-3 hidden md:table-cell"><span className="text-xs bg-gray-100 px-2 py-1 rounded-full">{p.category_slug}</span></td>
                <td className="p-3 font-medium">Rp {p.price.toLocaleString('id-ID')}</td>
                <td className="p-3 hidden md:table-cell">{p.click_count || 0}</td>
                <td className="p-3 text-right">
                  <button onClick={() => startEdit(p)} className="p-2 hover:bg-gray-100 rounded-full"><Pencil size={14} /></button>
                  <button onClick={() => remove(p.id)} className="p-2 hover:bg-gray-100 rounded-full text-red-600"><Trash2 size={14} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display font-bold text-lg mb-4">{editingId ? 'Edit Produk' : 'Tambah Produk'}</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <div><label className="text-xs font-medium">Nama</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" /></div>
              <div><label className="text-xs font-medium">Slug</label><input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value.replace(/[^a-z0-9-]/gi, '-').toLowerCase() })} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" /></div>
              <div className="sm:col-span-2"><label className="text-xs font-medium">Deskripsi</label><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm min-h-[60px]" /></div>
              <div><label className="text-xs font-medium">Harga (IDR)</label><input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: parseInt(e.target.value || 0, 10) })} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" /></div>
              <div><label className="text-xs font-medium">Kategori</label>
                <select value={form.category_slug} onChange={(e) => setForm({ ...form, category_slug: e.target.value })} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm">
                  {cats.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                </select>
              </div>
              <div><label className="text-xs font-medium">Jumlah Sticker</label><input type="number" value={form.sticker_count} onChange={(e) => setForm({ ...form, sticker_count: parseInt(e.target.value || 0, 10) })} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" /></div>
              <div><label className="text-xs font-medium">Format File</label><input value={form.file_format} onChange={(e) => setForm({ ...form, file_format: e.target.value })} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" /></div>
              <div className="sm:col-span-2"><label className="text-xs font-medium">URL Shopee</label><input value={form.shopee_url} onChange={(e) => setForm({ ...form, shopee_url: e.target.value })} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" /></div>
              <div className="sm:col-span-2">
                <label className="text-xs font-medium">URL Gambar</label>
                {form.images.map((u, i) => (
                  <div key={i} className="flex gap-2 mt-2">
                    <input value={u} onChange={(e) => updateImg(i, e.target.value)} placeholder="https://..." className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" />
                    {form.images.length > 1 && <button type="button" onClick={() => setForm({ ...form, images: form.images.filter((_, x) => x !== i) })} className="px-3 py-2 border rounded-lg text-sm text-red-600">×</button>}
                  </div>
                ))}
                <button type="button" onClick={() => setForm({ ...form, images: [...form.images, ''] })} className="mt-2 text-sm text-[#EE4D2D] font-medium">+ Tambah Gambar</button>
              </div>
              <div className="flex items-center gap-2"><input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} /><label className="text-sm">Best Seller</label></div>
              <div className="flex items-center gap-2"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /><label className="text-sm">Aktif</label></div>
            </div>
            <div className="flex gap-2 mt-6 justify-end">
              <button onClick={() => setOpen(false)} className="px-4 py-2 border border-gray-200 rounded-full text-sm font-medium">Batal</button>
              <button onClick={save} className="px-6 py-2 rounded-full bg-[#EE4D2D] text-white text-sm font-medium hover:bg-[#D74226]">Simpan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
