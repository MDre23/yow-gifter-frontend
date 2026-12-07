"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function SplashScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulation d'une barre de chargement sur 15 secondes
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 150); // 150ms * 100 = 15 000ms (15 secondes)

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A4533]">
      <div className="relative flex h-32 w-32 animate-pulse items-center justify-center rounded-3xl bg-white p-4 shadow-2xl">
        <Image
          src="/images/logo.png"
          alt="Yow Gifter"
          width={100}
          height={100}
          className="h-full w-full object-contain"
          priority
        />
      </div>
      
      <div className="mt-8 flex flex-col items-center gap-3">
        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-white/20">
          <div 
            className="h-full bg-white transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-medium text-white/70">
          Chargement de l'application... {progress}%
        </span>
      </div>
    </div>
  );
}