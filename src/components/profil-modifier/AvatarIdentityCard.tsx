"use client";

import { useState, useEffect } from "react";
import { User, Camera, Loader2 } from "lucide-react";
import { authService } from "@/services/auth.service";
import { formatImageUrl } from "@/services/donation.service";
import { compressImage } from "@/lib/image-compressor";
import { useToast } from "@/providers";

export default function AvatarIdentityCard() {
  const toast = useToast();
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    authService
      .getMe()
      .then((me) => {
        if (!me) return;
        setUserName(me.firstName ? `${me.firstName} ${me.lastName || ""}`.trim() : me.username);
        setEmail(me.email);
        if (me.avatarUrl) setAvatar(formatImageUrl(me.avatarUrl));
      })
      .catch(() => {
        setUserName(localStorage.getItem("yg_username") || "");
        setEmail(localStorage.getItem("yg_user_email") || "");
      });
  }, []);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploading(true);
      
      try {
        const compressedFile = await compressImage(file, 400, 0.8);
        const previewUrl = URL.createObjectURL(compressedFile);
        setAvatar(previewUrl);
        
        const updated = await authService.uploadAvatar(compressedFile);
        if (updated.avatarUrl) {
          setAvatar(formatImageUrl(updated.avatarUrl));
        }
        toast.success("Photo de profil mise à jour !");
        URL.revokeObjectURL(previewUrl);
      } catch {
        toast.error("Erreur lors de l'upload de la photo de profil.");
        authService.getMe().then(me => setAvatar(me.avatarUrl ? formatImageUrl(me.avatarUrl) : null));
      } finally {
        setUploading(false);
      }
    }
  };

  return (
    <section className="pb-6 border-b border-[#E5E7E6] dark:border-[#262F2B] flex items-center gap-4">
      <div className="relative shrink-0">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#EFF5F1] dark:bg-[#0F1915] overflow-hidden flex items-center justify-center text-[#0A5C46] dark:text-[#10B981]">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatar} alt={userName} className="w-full h-full object-cover" />
          ) : (
            <User className="w-8 h-8" strokeWidth={1.6} />
          )}
          {uploading && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Loader2 className="w-5 h-5 text-white animate-spin" />
            </div>
          )}
        </div>
        <label
          htmlFor="avatar-input"
          title="Changer la photo"
          className="absolute -bottom-0.5 -right-0.5 w-7 h-7 rounded-full bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] text-white dark:text-[#07241B] flex items-center justify-center cursor-pointer ring-2 ring-[#FAFAFA] dark:ring-[#0B0E0D] transition-colors"
        >
          <Camera className="w-3.5 h-3.5" />
        </label>
        <input
          id="avatar-input"
          type="file"
          accept="image/png, image/jpeg, image/webp"
          className="hidden"
          onChange={handleAvatarChange}
          disabled={uploading}
        />
      </div>

      <div className="min-w-0">
        <h2 className="font-heading text-base font-semibold text-[#111312] dark:text-[#F1F4F2] truncate">
          {userName || "\u00a0"}
        </h2>
        <p className="text-xs sm:text-sm text-[#5A615E] dark:text-[#A1ABA6] truncate">{email}</p>
      </div>
    </section>
  );
}