"use client";

import { useMemo, useState, useEffect } from "react";
import dynamic from "next/dynamic";

const Snowfall = dynamic(() => import("react-snowfall"), { ssr: false });

export default function ChristmasDecorations() {
  // 🎄 Affiché du 1er décembre au 1er janvier inclus
  const isChristmasTime = useMemo(() => {
    const now = new Date();
    const month = now.getMonth();
    const day = now.getDate();
    return month === 11 || (month === 0 && day === 1);
  }, []);

  const [snowImages, setSnowImages] = useState<HTMLImageElement[]>([]);

  // 📱 Détection de l'écran pour adapter la densité de neige
  const [snowflakeCount, setSnowflakeCount] = useState(115);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        // 💻 PC / Grand écran : beaucoup plus de neige
        setSnowflakeCount(300); 
      } else if (window.innerWidth >= 768) {
        // 📟 Tablette : densité intermédiaire
        setSnowflakeCount(180);
      } else {
        // 📱 Mobile : densité réduite pour préserver les performances
        setSnowflakeCount(60);
      }
    };

    // On lance la détection au chargement
    handleResize();

    // On écoute les redimensionnements de fenêtre
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isChristmasTime) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const imageUrls = [
      "/images/snowflakes/flocon-1.svg",
      "/images/snowflakes/flocon-2.svg",
      "/images/snowflakes/flocon-3.svg",
    ];

    // 🎨 Charge un SVG, force tous ses éléments en blanc, et le retourne en image
    const makeWhiteSvg = async (url: string): Promise<HTMLImageElement | null> => {
      try {
        const res = await fetch(url);
        let svg = await res.text();

        svg = svg.replace(/\bfill\s*=\s*["'][^"']*["']/gi, 'fill="#FFFFFF"');
        svg = svg.replace(/\bstroke\s*=\s*["'][^"']*["']/gi, 'stroke="#FFFFFF"');
        svg = svg.replace(/\bfill\s*:\s*[^;"'}]*/gi, "fill:#FFFFFF");
        svg = svg.replace(/\bstroke\s*:\s*[^;"'}]*/gi, "stroke:#FFFFFF");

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

    // ⏳ La neige démarre une fois la page chargée pour ne pas retarder l'affichage
    let cancelled = false;
    const start = () => {
      Promise.all(imageUrls.map(makeWhiteSvg)).then((loadedImages) => {
        if (cancelled) return;
        const valid = loadedImages.filter((img): img is HTMLImageElement => img !== null);
        setSnowImages(valid);
      });
    };
    const timer = window.setTimeout(start, 2500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isChristmasTime]);

  // ✨ Boules de lumière rouges et jaunes 
   
   const orbs = useMemo(() => {
    if (!isChristmasTime) return [];
    return Array.from({ length: 22 }, (_, i) => ({ // ⬅️ 22 au lieu de 14
      id: i,
      // Distribution améliorée : multiplicateurs "premiers" pour éviter les regroupements
      left: (i * 17 + 7) % 92,     // ⬅️ réparti entre 0% et 92%
      top: ((i * 21 + 11) % 78) + 4, // ⬅️ réparti entre 4% et 82%
      color: i % 2 === 0 ? "red" : "yellow",
      delay: (i * 0.7) % 5,
      size: 8 + (i % 3) * 6,
    }));
  }, [isChristmasTime]);

  if (!isChristmasTime) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[5]" aria-hidden="true">
      
      {/* ❄️ Neige : uniquement les flocons SVG, sans les petits ronds */}
      {snowImages.length > 0 && (
        <Snowfall
          images={snowImages}
          snowflakeCount={snowflakeCount} // ⬅️ Utilise le state dynamique ici
          radius={[8.0, 15.0]}
          speed={[0.6, 0.9]}
          wind={[-0.2, 0.2]}
          changeFrequency={200}
          style={{ pointerEvents: "none" }}
        />
      )}

      {/* ✨ Boules de lumière rouges et jaunes */}
      {orbs.map((orb) => (
        <span
          key={`orb-${orb.id}`}
          className="absolute rounded-full"
          style={{
            left: `${orb.left}%`,
            top: `${orb.top}%`,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            backgroundColor:
              orb.color === "red"
                ? "rgba(255, 80, 80, 0.35)"
                : "rgba(255, 220, 100, 0.35)",
            boxShadow:
              orb.color === "red"
                ? `0 0 ${orb.size * 2}px rgba(255, 80, 80, 0.45)`
                : `0 0 ${orb.size * 2}px rgba(255, 220, 100, 0.45)`,
            animation: `twinkleOrb ${3 + orb.delay}s ease-in-out ${orb.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}