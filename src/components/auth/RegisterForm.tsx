"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth.service";
import { Eye, EyeOff } from "lucide-react";
import LocationSelector from "@/components/ui/LocationSelector";
import { useUiPreferences } from "@/providers";

const LIMITS = {
  username: { min: 3, max: 30 },
  email: { max: 100 },
  password: { min: 8, max: 64 },
  phone: { min: 9, max: 9 },
  age: { min: 16, max: 99 },
} as const;

function sanitizeText(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim();
}
function isValidUsername(value: string): boolean {
  return /^[a-zA-Z0-9_-]+$/.test(value);
}
function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && !value.includes("..");
}
function isValidCameroonPhone(digits: string): boolean {
  return /^6\d{8}$/.test(digits);
}
function isValidPassword(value: string): boolean {
  return (
    value.length >= LIMITS.password.min &&
    value.length <= LIMITS.password.max &&
    /[a-zA-Z]/.test(value) &&
    /\d/.test(value)
  );
}
function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

type FieldErrors = Partial<
  Record<"username" | "age" | "phone" | "email" | "password" | "neighborhood" | "charte", string>
>;

export default function RegisterForm() {
  const router = useRouter();
  const { lang } = useUiPreferences();
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCity, setSelectedCity] = useState<string>("Yaoundé");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [neighborhood, setNeighborhood] = useState("Melen");
  const [age, setAge] = useState("");
  const [charteAccepted, setCharteAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  // 🎯 Validation bilingue
  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    const t = {
      fr: {
        usernameLen: `Entre ${LIMITS.username.min} et ${LIMITS.username.max} caractères.`,
        usernameInvalid: "Lettres, chiffres, _ et - uniquement.",
        ageRange: `Entre ${LIMITS.age.min} et ${LIMITS.age.max} ans.`,
        phoneInvalid: "Numéro camerounais invalide (9 chiffres, commence par 6).",
        emailRequired: "E-mail obligatoire (max 100 caractères).",
        emailInvalid: "Format d'e-mail invalide.",
        neighborhoodReq: "Sélectionnez un quartier.",
        passwordInvalid: "Min. 8 caractères, au moins une lettre et un chiffre (max 64).",
        charteReq: "Vous devez accepter la charte.",
      },
      en: {
        usernameLen: `Between ${LIMITS.username.min} and ${LIMITS.username.max} characters.`,
        usernameInvalid: "Letters, numbers, _ and - only.",
        ageRange: `Between ${LIMITS.age.min} and ${LIMITS.age.max} years old.`,
        phoneInvalid: "Invalid Cameroonian number (9 digits, starts with 6).",
        emailRequired: "Email required (max 100 characters).",
        emailInvalid: "Invalid email format.",
        neighborhoodReq: "Please select a neighborhood.",
        passwordInvalid: "Min. 8 characters, at least one letter and one number (max 64).",
        charteReq: "You must accept the charter.",
      }
    }[lang];

    const u = sanitizeText(username);
    if (u.length < LIMITS.username.min || u.length > LIMITS.username.max) errors.username = t.usernameLen;
    else if (!isValidUsername(u)) errors.username = t.usernameInvalid;

    const ageNum = parseInt(age, 10);
    if (age && (ageNum < LIMITS.age.min || ageNum > LIMITS.age.max)) errors.age = t.ageRange;

    if (!isValidCameroonPhone(phone)) errors.phone = t.phoneInvalid;

    const em = sanitizeText(email).toLowerCase();
    if (!em || em.length > LIMITS.email.max) errors.email = t.emailRequired;
    else if (!isValidEmail(em)) errors.email = t.emailInvalid;

    if (!neighborhood) errors.neighborhood = t.neighborhoodReq;
    if (!isValidPassword(password)) errors.password = t.passwordInvalid;
    if (!charteAccepted) errors.charte = t.charteReq;

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    try {
      await authService.register({
        email: sanitizeText(email).toLowerCase(),
        password,
        username: sanitizeText(username),
        neighborhood: `${selectedCity} - ${neighborhood}`,
        phone: `+237${phone}`,
        age: age ? parseInt(age, 10) : undefined,
      });
      router.push("/explorer");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : (lang === "fr" ? "Erreur lors de l'inscription." : "Registration error.");
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full h-10 px-3.5 bg-[#FFFFFF] dark:bg-[#1B221F] border border-[#E5E7E6] dark:border-[#262F2B] rounded-[12px] text-sm text-[#111312] dark:text-[#F1F4F2] placeholder:text-[#5A615E] dark:placeholder:text-[#A1ABA6] focus:outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981] transition-colors";
  const errorText = "text-[11px] text-red-600 dark:text-red-400 mt-1 font-medium";
  const labelClass = "block text-xs font-medium text-[#111312] dark:text-[#F1F4F2] mb-1";

  return (
    <form className="space-y-3" onSubmit={handleSubmit} noValidate>
      {error && (
        <div role="alert" className="p-2.5 rounded-[12px] bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-medium">
          {error}
        </div>
      )}

      <div>
        <label className={labelClass}>
          {lang === "fr" ? "Pseudo ou association" : "Username or organization"}
        </label>
        <input
          type="text"
          required
          autoComplete="username"
          maxLength={LIMITS.username.max}
          value={username}
          onChange={(e) => {
            const v = e.target.value.replace(/[^a-zA-Z0-9_-]/g, "");
            setUsername(v.slice(0, LIMITS.username.max));
          }}
          placeholder={lang === "fr" ? "Ex : Marie_K" : "Ex: Marie_K"}
          className={inputClass}
        />
        {fieldErrors.username && <p className={errorText}>{fieldErrors.username}</p>}
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div>
          <label className={labelClass}>{lang === "fr" ? "Âge" : "Age"}</label>
          <input
            type="number"
            min={LIMITS.age.min}
            max={LIMITS.age.max}
            inputMode="numeric"
            value={age}
            onChange={(e) => setAge(onlyDigits(e.target.value).slice(0, 2))}
            placeholder="24"
            className={inputClass}
          />
          {fieldErrors.age && <p className={errorText}>{fieldErrors.age}</p>}
        </div>

        <div className="col-span-2">
          <label className={labelClass}>{lang === "fr" ? "Téléphone" : "Phone"}</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#5A615E] dark:text-[#A1ABA6] font-medium select-none">
              +237
            </span>
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={9}
              value={phone}
              onChange={(e) => setPhone(onlyDigits(e.target.value).slice(0, 9))}
              placeholder="6XXXXXXXX"
              className="w-full h-10 pl-12 pr-3.5 bg-[#FFFFFF] dark:bg-[#1B221F] border border-[#E5E7E6] dark:border-[#262F2B] rounded-[12px] text-sm text-[#111312] dark:text-[#F1F4F2] placeholder:text-[#5A615E] dark:placeholder:text-[#A1ABA6] focus:outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981] transition-colors"
            />
          </div>
          {fieldErrors.phone && <p className={errorText}>{fieldErrors.phone}</p>}
        </div>
      </div>

      <div>
        <label className={labelClass}>{lang === "fr" ? "E-mail" : "Email"}</label>
        <input
          type="email"
          required
          autoComplete="email"
          maxLength={LIMITS.email.max}
          value={email}
          onChange={(e) => setEmail(e.target.value.slice(0, LIMITS.email.max))}
          placeholder={lang === "fr" ? "nom@exemple.cm" : "name@example.com"}
          className={inputClass}
        />
        {fieldErrors.email && <p className={errorText}>{fieldErrors.email}</p>}
      </div>

      <div>
        <LocationSelector
          city={selectedCity}
          neighborhood={neighborhood}
          onChangeCity={setSelectedCity}
          onChangeNeighborhood={setNeighborhood}
        />
        {fieldErrors.neighborhood && <p className={errorText}>{fieldErrors.neighborhood}</p>}
      </div>

      <div>
        <label className={labelClass}>{lang === "fr" ? "Mot de passe" : "Password"}</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            required
            autoComplete="new-password"
            minLength={LIMITS.password.min}
            maxLength={LIMITS.password.max}
            value={password}
            onChange={(e) => setPassword(e.target.value.slice(0, LIMITS.password.max))}
            placeholder={lang === "fr" ? "Min. 8 caractères, lettre + chiffre" : "Min. 8 chars, letter + number"}
            className="w-full h-10 pl-3.5 pr-11 bg-[#FFFFFF] dark:bg-[#1B221F] border border-[#E5E7E6] dark:border-[#262F2B] rounded-[12px] text-sm text-[#111312] dark:text-[#F1F4F2] placeholder:text-[#5A615E] dark:placeholder:text-[#A1ABA6] focus:outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981] transition-colors"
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
        {fieldErrors.password && <p className={errorText}>{fieldErrors.password}</p>}
      </div>

      <div>
        <label className="flex items-start gap-2 cursor-pointer select-none pt-1">
          <input
            type="checkbox"
            checked={charteAccepted}
            onChange={(e) => setCharteAccepted(e.target.checked)}
            className="w-4 h-4 mt-0.5 rounded accent-[#0A5C46] dark:accent-[#10B981]"
          />
          <span className="text-xs text-[#5A615E] dark:text-[#A1ABA6]">
            {lang === "fr" ? "J'accepte la " : "I accept the "}
            {/* 🔗 LIEN CORRIGÉ VERS LA POLITIQUE DE CONFIDENTIALITÉ */}
            <Link
              href="/politique-de-confidentialite"
              className="text-[#0A5C46] dark:text-[#10B981] font-medium hover:underline"
            >
              {lang === "fr" ? "charte de partage solidaire" : "community sharing charter"}
            </Link>
            .
          </span>
        </label>
        {fieldErrors.charte && <p className={errorText}>{fieldErrors.charte}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full h-11 bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] text-sm font-semibold rounded-[12px] transition-colors flex items-center justify-center cursor-pointer disabled:opacity-70"
      >
        {loading
          ? lang === "fr" ? "Création..." : "Creating..."
          : lang === "fr" ? "Créer mon compte" : "Create account"}
      </button>
    </form>
  );
}