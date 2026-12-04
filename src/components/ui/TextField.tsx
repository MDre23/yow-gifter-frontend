//Nouveau fichier pour faire apparaitre les ecrit de l'onglet rendez vous 

"use client";

import { useId } from "react";

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: "text" | "date" | "time" | "email";
}

export default function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: TextFieldProps) {
  const id = useId(); // relie le label au champ (cliquer sur le label active le champ)

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium text-slate-600"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{ colorScheme: "light" }}
        className="w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#004e3e] focus:ring-2 focus:ring-[#004e3e]/15"
      />
    </div>
  );
}