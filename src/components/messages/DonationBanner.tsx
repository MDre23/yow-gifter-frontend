import Link from "next/link";

interface DonationBannerProps {
  image: string;
  title: string;
  href: string;
}

export default function DonationBanner({ image, title, href }: DonationBannerProps) {
  return (
    <div className="px-3 sm:px-4 py-2 border-b border-slate-100 bg-slate-50/60 flex items-center gap-3 shrink-0">
      <img src={image} alt="" className="w-10 h-10 rounded-xl object-cover shrink-0" />
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium text-slate-900 truncate">{title}</h3>
      </div>
      <Link
        href={href}
        className="shrink-0 h-8 px-3 inline-flex items-center rounded-full border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
      >
        Voir
      </Link>
    </div>
  );
}