import React from "react";
import api from "@/lib/api";
import { toast } from "sonner";

export default function AdminContent() {
  const [hero, setHero] = React.useState({ title: "", subtitle: "", cta_label: "" });
  const [about, setAbout] = React.useState({ title: "", body: "" });
  const [saving, setSaving] = React.useState("");

  React.useEffect(() => {
    api.get("/content/home_hero").then((r) => setHero(r.data.value || {}));
    api.get("/content/about").then((r) => setAbout(r.data.value || {}));
  }, []);

  const saveHero = async () => {
    setSaving("hero");
    try {
      await api.put("/content/home_hero", { key: "home_hero", value: hero });
      toast.success("Hero disimpan");
    } catch { toast.error("Gagal simpan hero"); }
    setSaving("");
  };

  const saveAbout = async () => {
    setSaving("about");
    try {
      await api.put("/content/about", { key: "about", value: about });
      toast.success("About disimpan");
    } catch { toast.error("Gagal simpan about"); }
    setSaving("");
  };

  const input = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#EE4D2D]/40";
  const textarea = input + " resize-none";

  return (
    <div className="space-y-6">
      <section className="bg-white border border-gray-100 rounded-2xl p-5 space-y-3">
        <h3 className="font-display font-bold text-lg">Hero Beranda</h3>
        <div>
          <label className="text-sm font-medium text-gray-600 mb-1 block">Judul</label>
          <input className={input} value={hero.title || ""} onChange={(e) => setHero({ ...hero, title: e.target.value })} />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600 mb-1 block">Subtitle</label>
          <textarea rows={3} className={textarea} value={hero.subtitle || ""} onChange={(e) => setHero({ ...hero, subtitle: e.target.value })} />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600 mb-1 block">Label Tombol CTA</label>
          <input className={input} value={hero.cta_label || ""} onChange={(e) => setHero({ ...hero, cta_label: e.target.value })} />
        </div>
        <button onClick={saveHero} disabled={saving === "hero"}
          className="px-4 py-2 bg-[#EE4D2D] text-white rounded-lg text-sm font-medium hover:bg-[#D74226] disabled:opacity-50">
          {saving === "hero" ? "Menyimpan..." : "Simpan Hero"}
        </button>
      </section>

      <section className="bg-white border border-gray-100 rounded-2xl p-5 space-y-3">
        <h3 className="font-display font-bold text-lg">Halaman Tentang</h3>
        <div>
          <label className="text-sm font-medium text-gray-600 mb-1 block">Judul</label>
          <input className={input} value={about.title || ""} onChange={(e) => setAbout({ ...about, title: e.target.value })} />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600 mb-1 block">Isi</label>
          <textarea rows={6} className={textarea} value={about.body || ""} onChange={(e) => setAbout({ ...about, body: e.target.value })} />
        </div>
        <button onClick={saveAbout} disabled={saving === "about"}
          className="px-4 py-2 bg-[#EE4D2D] text-white rounded-lg text-sm font-medium hover:bg-[#D74226] disabled:opacity-50">
          {saving === "about" ? "Menyimpan..." : "Simpan Tentang"}
        </button>
      </section>
    </div>
  );
}
