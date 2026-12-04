import { Send } from "lucide-react";

interface MessageInputProps {
  value: string;
  disabled?: boolean;
  placeholder?: string;
  onChange: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function MessageInput({
  value,
  disabled = false,
  placeholder = "Écrivez un message",
  onChange,
  onSubmit,
}: MessageInputProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="px-3 py-2.5 bg-white border-t border-slate-100 flex items-center gap-2 shrink-0"
    >
      <input
        type="text"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 h-12 px-5 bg-[#f4f6f5] border border-transparent rounded-full text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-200 focus:ring-2 focus:ring-[#004e3e]/10 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        aria-label="Envoyer"
        className="w-12 h-12 shrink-0 rounded-full bg-[#004e3e] hover:bg-[#0d6854] disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer text-white"
      >
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}