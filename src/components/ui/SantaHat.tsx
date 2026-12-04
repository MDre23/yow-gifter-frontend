"use client";

import { useEffect, useState } from "react";
import { isChristmasSeason } from "@/lib/season";

export default function SantaHat({ className = "" }: { className?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- date du client, évite un écart d'hydratation
    setVisible(isChristmasSeason());
  }, []);

  if (!visible) return null;

  return (
    <svg
      viewBox="0 0 32 28"
      aria-hidden="true"
      className={`pointer-events-none absolute -top-[13px] -right-[17px] w-8 h-7 rotate-[16deg] ${className}`}
    >
      <path d="M4 21C6 11 12 4 20 4c4 0 6.5 3 7.5 8l-3 1.5C23.5 10 21.5 9 19.5 9.5 15 10.5 13 15 12.5 21Z" fill="#d42c2c" />
      <path d="M20 4c4 0 6.5 3 7.5 8l-3 1.5C23.5 10 21.5 9 19.5 9.5Z" fill="#b51f1f" />
      <rect x="2" y="19.5" width="13" height="5.5" rx="2.75" fill="#fff" stroke="#e2e8f0" strokeWidth="0.75" />
      <circle cx="26.5" cy="14.5" r="3.2" fill="#fff" stroke="#e2e8f0" strokeWidth="0.75" />
    </svg>
  );
}
