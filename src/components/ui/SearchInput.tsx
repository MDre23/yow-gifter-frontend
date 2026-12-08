import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = "Rechercher...",
}: SearchInputProps) {
  return (
    <div className="relative">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6] pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-10 pl-10 pr-3.5 rounded-[12px] border border-[#E5E7E6] dark:border-[#262F2B] bg-[#FAFAFA] dark:bg-[#1B221F] text-sm text-[#111312] dark:text-[#F1F4F2] placeholder:text-[#5A615E] dark:placeholder:text-[#A1ABA6] focus:outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981] transition-colors"
      />
    </div>
  );
}
