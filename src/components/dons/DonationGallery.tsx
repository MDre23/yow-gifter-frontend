"use client";

interface DonationGalleryProps {
  title: string;
  images: string[];
  status: string;
  activeImageIndex: number;
  onSelectImage: (idx: number) => void;
}

export default function DonationGallery({
  title,
  images,
  activeImageIndex,
  onSelectImage,
}: DonationGalleryProps) {
  return (
    <div className="space-y-3">
      <div className="rounded-[20px] overflow-hidden bg-[#F2F3F2] dark:bg-[#1B221F] relative aspect-[4/3]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[activeImageIndex] || images[0]}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="flex items-center gap-3">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectImage(idx)}
              className={`relative w-20 h-16 rounded-[12px] overflow-hidden border-2 transition-all cursor-pointer ${
                activeImageIndex === idx
                  ? "border-[#0A5C46] dark:border-[#10B981]"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
