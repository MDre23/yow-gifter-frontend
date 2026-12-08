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

  const input =
    "w-full h-10 px-3.5 rounded-[12px] bg-[#FFFFFF] dark:bg-[#141917] text-[#111312] dark:text-[#F1F4F2] text-sm border border-[#E5E7E6] dark:border-[#262F2B] focus:outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981] transition-colors";
  const label = "block text-xs font-medium text-[#111312] dark:text-[#F1F4F2] mb-1.5";

  return (
    <section>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <label htmlFor="pf-username" className={label}>Nom d&apos;utilisateur</label>
            <input id="pf-username" type="text" required value={username} onChange={(e) => setUsername(e.target.value)} className={input} />
          </div>
          <div>
            <label htmlFor="pf-age" className={label}>Âge</label>
            <input id="pf-age" type="number" min={16} max={100} value={age} onChange={(e) => setAge(parseInt(e.target.value) || 18)} className={input} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="pf-first" className={label}>Prénom</label>
            <input id="pf-first" type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={input} />
          </div>
          <div>
            <label htmlFor="pf-last" className={label}>Nom</label>
            <input id="pf-last" type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className={input} />
          </div>
        </div>

        <div>
          <LocationSelector city={city} neighborhood={neighborhood} onChangeCity={setCity} onChangeNeighborhood={setNeighborhood} />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="pf-bio" className="text-xs font-medium text-[#111312] dark:text-[#F1F4F2]">Bio</label>
            <span className="text-xs text-[#5A615E] dark:text-[#A1ABA6]">{bio.length}/300</span>
          </div>
          <textarea id="pf-bio" rows={3} maxLength={300} value={bio} onChange={(e) => setBio(e.target.value)} className={`${input} h-auto py-2.5 resize-none`} />
        </div>

        {saved && (
          <p role="status" className="flex items-center gap-2 text-xs font-medium text-[#0A5C46] dark:text-[#10B981]">
            <Check className="w-4 h-4" /> Modifications enregistrées
          </p>
        )}

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
          <button type="button" onClick={() => router.push("/profil")} className="h-10 px-4 rounded-[12px] text-sm font-medium text-[#5A615E] dark:text-[#A1ABA6] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] transition-colors cursor-pointer">
            Annuler
          </button>
          <button type="submit" disabled={loading} className="h-10 px-6 rounded-[12px] bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60">
            {loading ? "Enregistrement…" : "Enregistrer"}
          </button>
        </div>
      </form>
    </section>
  );
}