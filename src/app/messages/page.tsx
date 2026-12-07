"use client";

import { Suspense } from "react";
import MessagesContent from "./MessagesContent";

export default function MessagesPage() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center bg-[#f4f6f5]">Chargement de la messagerie...</div>}>
      <MessagesContent />
    </Suspense>
  );
}