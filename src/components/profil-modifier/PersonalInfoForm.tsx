"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { authService } from "@/services/auth.service";
import { useToast } from "@/providers";
import LocationSelector from "@/components/ui/LocationSelector";

export default function PersonalInfoForm() {
  const router = useRouter();
  const toast = useToast();
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState<number>(22);
  const [city, setCity] = useState("Yaoundé");
  const [neighborhood, setNeighborhood] = useState("Melen");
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
            if (me.neighborhood.includes(" - ")) {
              const parts = me.neighborhood.split(" - ");
              setCity(parts[0]);
              setNeighborhood(parts[1]);
            } else {
              setCity(me.city || "Yaoundé");
              setNeighborhood(me.neighborhood);
            }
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
        username, firstName, lastName, age, bio,
        neighborhood: `${city} - ${neighborhood}`,
      });
      
      setSaved(true);
      toast.success("Profil mis à jour avec succès !");
      setTimeout(() => setSaved(false), 3000);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Erreur lors de la mise à jour du profil.");
    } finally {
      setLoading(false);
    }
  };

  const input = "w-full h-11 px-4 rounded-2xl bg-[#f4f6f5] text-slate-900 text-sm border border-transparent focus:bg-white focus:outline-none focus:border-[#004e3e] focus:ring-2 focus:ring-[#004e3e]/15 transition-colors";
  const label = "block text-sm font-medium text-slate-700 mb-1.5";

  return (
    <section className="bg-white rounded-[28px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] p-5 sm:p-6">
      <h2 className="text-base font-semibold text-slate-900 mb-5">Informations</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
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
        </div>

        <div>
          <LocationSelector city={city} neighborhood={neighborhood} onChangeCity={setCity} onChangeNeighborhood={setNeighborhood} />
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
            <Check className="w-4 h-4" /> Modifications enregistrées
          </p>
        )}

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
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