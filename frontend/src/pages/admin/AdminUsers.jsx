import React from "react";
import api from "@/lib/api";
import { toast } from "sonner";
import { Shield, User as UserIcon, ToggleLeft, ToggleRight } from "lucide-react";

export default function AdminUsers() {
  const [users, setUsers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");

  const fetchUsers = async () => {
    try {
      const { data } = await api.get("/users");
      setUsers(data);
    } catch { toast.error("Gagal memuat user"); }
    setLoading(false);
  };

  React.useEffect(() => { fetchUsers(); }, []);

  const toggleUser = async (userId) => {
    try {
      const { data } = await api.put(`/users/${userId}/toggle`);
      setUsers((prev) => prev.map((u) => u.id === userId ? { ...u, is_active: data.is_active } : u));
      toast.success(data.is_active ? "User diaktifkan" : "User dinonaktifkan");
    } catch { toast.error("Gagal mengubah status"); }
  };

  const filtered = users.filter((u) =>
    !search || u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="text-center py-12 text-gray-400">Memuat...</div>;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h2 className="font-display font-bold text-xl">Manajemen User</h2>
        <input
          placeholder="Cari user..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#EE4D2D]/40 w-64"
        />
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-500 text-xs uppercase">
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {u.avatar_url ? (
                        <img src={u.avatar_url} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#EE4D2D]/10 flex items-center justify-center">
                          <UserIcon size={14} className="text-[#EE4D2D]" />
                        </div>
                      )}
                      <span className="font-medium text-gray-800">{u.name || "-"}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{u.email}</td>
                  <td className="px-4 py-3">
                    {u.role === "admin" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                        <Shield size={12} /> Admin
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">{u.role || "user"}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {u.is_active !== false ? (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">Aktif</span>
                    ) : (
                      <span className="px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-xs font-medium">Nonaktif</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {u.role !== "admin" && (
                      <button onClick={() => toggleUser(u.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-[#EE4D2D] transition">
                        {u.is_active !== false ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                        {u.is_active !== false ? "Nonaktifkan" : "Aktifkan"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="text-center py-8 text-gray-400">Tidak ada user</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
