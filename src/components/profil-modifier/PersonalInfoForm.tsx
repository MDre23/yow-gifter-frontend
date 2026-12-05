"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Check } from "lucide-react";
import { authService } from "@/services/auth.service";

export default function PersonalInfoForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState<number>(22);
  const [location, setLocation] = useState("yaounde-melen");
  const [bio, setBio] = useState("");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      authService.getMe().then((me) => {
        if (me) {
          if (me.username) setUsername(me.username);
          if (me.firstName) setFirstName(me.firstName);
          if (me.lastName) setLastName(me.lastName);
          if (me.age) setAge(me.age);
          if (me.bio) setBio(me.bio);
          if (me.neighborhood) {
            if (me.neighborhood.toLowerCase().includes("bastos")) setLocation("yaounde-bastos");
            else if (me.neighborhood.toLowerCase().includes("polytech") || me.neighborhood.toLowerCase().includes("ngoa")) setLocation("yaounde-polytech");
            else if (me.neighborhood.toLowerCase().includes("biyem")) setLocation("yaounde-biyemassi");
            else setLocation("yaounde-melen");
          }
        }
      }).catch(() => {});
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await authService.updateProfile({
        username,
        firstName,
        lastName,
        age,
        bio,
        neighborhood: location.split('-')[1] || "Melen"
      });
      
      setSaved(true);
      setTimeout(() => setSaved(false), 4000);
    } catch {
      alert("Erreur lors de la mise à jour du profil. Vérifie ta connexion.");
    } finally {
      setLoading(false);
    }
  };

  const input =
    "w-full h-11 px-4 rounded-2xl bg-[#f4f6f5] text-slate-900 text-sm border border-transparent focus:bg-white focus:outline-none focus:border-[#004e3e] focus:ring-2 focus:ring-[#004e3e]/15 transition-colors";
  const label = "block text-sm font-medium text-slate-700 mb-1.5";

  return (
    <section className="bg-white rounded-[28px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] p-5 sm:p-6">
      <h2 className="text-base font-semibold text-slate-900 mb-5">Informations</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="pf-username" className={label}>Nom d&apos;utilisateur / Association</label>
          <input id="pf-username" type="text" required value={username} onChange={(e) => setUsername(e.target.value)} className={input} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="pf-first" className={label}>Prénom (optionnel)</label>
            <input id="pf-first" type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={input} />
          </div>
          <div>
            <label htmlFor="pf-last" className={label}>Nom (optionnel)</label>
            <input id="pf-last" type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className={input} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="pf-age" className={label}>Âge</label>
            <input id="pf-age" type="number" min={16} max={100} value={age} onChange={(e) => setAge(parseInt(e.target.value) || 18)} className={input} />
          </div>
          <div>
            <label htmlFor="pf-loc" className={label}>Quartier</label>
            <div className="relative">
              <select id="pf-loc" value={location} onChange={(e) => setLocation(e.target.value)} className={`${input} pr-10 appearance-none cursor-pointer`}>
                <option value="yaounde-melen">Melen / Campus UY1</option>
                <option value="yaounde-polytech">ENSPY / Ngoa-Ekellé</option>
                <option value="yaounde-bastos">Bastos</option>
                <option value="yaounde-biyemassi">Biyem-Assi</option>
                <option value="yaounde-omnisport">Omnisports</option>
                <option value="autre">Autre</option>
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="pf-bio" className="text-sm font-medium text-slate-700">Bio</label>
            <span className="text-xs text-slate-400">{bio.length}/300</span>
          </div>
          <textarea id="pf-bio" rows={3} maxLength={300} value={bio} onChange={(e) => setBio(e.target.value)} className={`${input} h-auto py-3 resize-none`} />
        </div>

        {saved && (
          <p role="status" className="flex items-center gap-2 text-sm text-emerald-700">
            <Check className="w-4 h-4" />
            Modifications enregistrées
          </p>
        )}

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-1">
          <button type="button" onClick={() => router.push("/profil")} className="h-12 px-5 rounded-full text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer">
            Annuler
          </button>
          <button type="submit" disabled={loading} className="h-12 px-7 rounded-full bg-[#004e3e] hover:bg-[#0d6854] text-white text-sm font-medium transition-colors cursor-pointer disabled:opacity-60">
            {loading ? "Enregistrement…" : "Enregistrer"}
          </button>
        </div>
      </form>
    </section>
  );
}