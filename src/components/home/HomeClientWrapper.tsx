"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SplashScreen from "@/components/ui/SplashScreen";

export default function HomeClientWrapper() {
  const router = useRouter();
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("yg_jwt");
    const isStandalone = 
      window.matchMedia("(display-mode: standalone)").matches || 
      (window.navigator as any).standalone === true;

    if (isStandalone) {
      setShowSplash(true);
      const timer = setTimeout(() => {
        router.replace(token ? "/explorer" : "/auth");
      }, 15000);
      return () => clearTimeout(timer);
    }
  }, [router]);

  if (!showSplash) return null;
  return (
    <div className="fixed inset-0 z-[100]">
      <SplashScreen />
    </div>
  );
}