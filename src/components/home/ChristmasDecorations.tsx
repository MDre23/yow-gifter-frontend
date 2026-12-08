"use client";

import { useMemo, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { isChristmasSeason } from "@/lib/season";

const Snowfall = dynamic(() => import("react-snowfall"), { ssr: false });

export default function ChristmasDecorations() {
  const isChristmasTime = useMemo(() => isChristmasSeason(), []);
  const [snowImages, setSnowImages] = useState<HTMLImageElement[]>([]);
  const [snowflakeCount, setSnowflakeCount] = useState(28);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const handleResize = () => {
      if (window.innerWidth >= 1024) setSnowflakeCount(42);
      else if (window.innerWidth >= 768) setSnowflakeCount(28);
      else setSnowflakeCount(16);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isChristmasTime || reducedMotion) return;

    const imageUrls = [
      "/images/snowflakes/flocon-1.svg",
      "/images/snowflakes/flocon-2.svg",
      "/images/snowflakes/flocon-3.svg",
    ];

    const makeWhiteSvg = async (url: string): Promise<HTMLImageElement | null> => {
      try {
        const res = await fetch(url);
        let svg = await res.text();
        svg = svg.replace(/\bfill\s*=\s*["'][^"']*["']/gi, 'fill="#FFFFFF"');
        svg = svg.replace(/\bstroke\s*=\s*["'][^"']*["']/gi, 'stroke="#FFFFFF"');
        svg = svg.replace(
          /<svg([^>]*)>/,
          `<svg$1><style>path,circle,rect,polygon,line,polyline,ellipse{fill:#FFFFFF !important;stroke:#FFFFFF !important;}</style>`
        );

        const blob = new Blob([svg], { type: "image/svg+xml" });
        const objectUrl = URL.createObjectURL(blob);
        const img = new Image();
        img.src = objectUrl;

        return new Promise<HTMLImageElement | null>((resolve) => {
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
        });
      } catch {
        return null;
      }
    };

    let cancelled = false;
    const timer = window.setTimeout(() => {
      Promise.all(imageUrls.map(makeWhiteSvg)).then((loadedImages) => {
        if (cancelled) return;
        setSnowImages(loadedImages.filter((img): img is HTMLImageElement => img !== null));
      });
    }, 1200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isChristmasTime, reducedMotion]);

  if (!isChristmasTime || reducedMotion) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[5] opacity-45" aria-hidden="true">
      {snowImages.length > 0 && (
        <Snowfall
          images={snowImages}
          snowflakeCount={snowflakeCount}
          radius={[6.0, 11.0]}
          speed={[0.4, 0.75]}
          wind={[-0.15, 0.15]}
          changeFrequency={240}
          style={{ pointerEvents: "none" }}
        />
      )}
    </div>
  );
}
