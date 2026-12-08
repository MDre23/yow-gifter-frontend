"use client";

import { Suspense } from "react";
import MessagesContent from "./MessagesContent";

export default function MessagesPage() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center bg-[#FAFAFA] dark:bg-[#0B0E0D] text-sm text-[#5A615E] dark:text-[#A1ABA6]">Chargement de la messagerie...</div>}>
      <MessagesContent />
    </Suspense>
  );
}