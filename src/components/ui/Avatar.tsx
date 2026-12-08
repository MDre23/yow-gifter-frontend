import { formatImageUrl } from "@/services/donation.service";

interface AvatarProps {
  name: string;
  src?: string | null;
  size?: "sm" | "md" | "lg";
}

const SIZES = {
  sm: "w-8 h-8 text-[10px]",
  md: "w-10 h-10 text-xs",
  lg: "w-12 h-12 text-sm",
};

export default function Avatar({ name, src, size = "md" }: AvatarProps) {
  return (
    <div
      className={`${SIZES[size]} shrink-0 rounded-full bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981] font-semibold flex items-center justify-center overflow-hidden`}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={formatImageUrl(src)}
          alt={name}
          className="w-full h-full object-cover"
        />
      ) : (
        name.slice(0, 2).toUpperCase()
      )}
    </div>
  );
}
