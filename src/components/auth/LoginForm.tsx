"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth.service";
import { Eye, EyeOff } from "lucide-react";
import { useUiPreferences } from "@/providers";

export default function LoginForm() {
  const router = useRouter();
  const { lang } = useUiPreferences();
  const [showPassword, setShowPassword] = useState(false);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await authService.login(identifier, password);
      router.push("/explorer");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : (lang === "fr" ? "Identifiants incorrects." : "Invalid credentials.");
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {error && (
        <div className="p-3 rounded-[12px] bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-medium">
          {error}
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-[#111312] dark:text-[#F1F4F2] mb-1.5">
          {lang === "fr" ? "E-mail ou pseudo" : "Email or username"}
        </label>
        <input
          type="text"
          required
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder={lang === "fr" ? "nom@exemple.cm" : "name@example.com"}
          className="w-full h-11 px-3.5 bg-[#FFFFFF] dark:bg-[#1B221F] border border-[#E5E7E6] dark:border-[#262F2B] rounded-[12px] text-sm text-[#111312] dark:text-[#F1F4F2] placeholder:text-[#5A615E] dark:placeholder:text-[#A1ABA6] focus:outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981] transition-colors"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-medium text-[#111312] dark:text-[#F1F4F2]">
            {lang === "fr" ? "Mot de passe" : "Password"}
          </label>
          <button
            type="button"
            className="text-xs text-[#0A5C46] dark:text-[#10B981] hover:underline font-medium cursor-pointer"
          >
            {lang === "fr" ? "Oublié ?" : "Forgot?"}
          </button>
        </div>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full h-11 pl-3.5 pr-11 bg-[#FFFFFF] dark:bg-[#1B221F] border border-[#E5E7E6] dark:border-[#262F2B] rounded-[12px] text-sm text-[#111312] dark:text-[#F1F4F2] placeholder:text-[#5A615E] dark:placeholder:text-[#A1ABA6] focus:outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981] transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-[10px] text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] transition-colors cursor-pointer"
            aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <label className="flex items-center gap-2 cursor-pointer select-none">
        <input
          type="checkbox"
          defaultChecked
          className="w-4 h-4 rounded accent-[#0A5C46] dark:accent-[#10B981]"
        />
        <span className="text-xs text-[#5A615E] dark:text-[#A1ABA6]">
          {lang === "fr" ? "Rester connecté" : "Keep me signed in"}
        </span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="w-full h-11 bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] text-sm font-semibold rounded-[12px] transition-colors flex items-center justify-center cursor-pointer disabled:opacity-70"
      >
        {loading
          ? lang === "fr" ? "Connexion..." : "Signing in..."
          : lang === "fr" ? "Se connecter" : "Sign in"}
      </button>
    </form>
  );
}