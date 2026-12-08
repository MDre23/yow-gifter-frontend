"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/layout/AppHeader";
import Footer from "@/components/layout/Footer";
import { CategoryType, ConditionType } from "@/types";
import { donationService } from "@/services/donation.service";
import { compressImage } from "@/lib/image-compressor";
import { DonnerHeader, PhotoUploadSection, ItemDetailsForm, LocationSection, DonationStatusModal } from "@/components/donner";

const categoryToIdMap: Record<CategoryType, number> = {
  "Livres & Manuels": 1, "Vêtements & Textiles": 2, "Mobilier & Logement": 3,
  "Informatique & Tech": 4, "Équipements domestiques": 5, "Autres": 6,
};

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"]);

function sanitizeInput(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim();
}

export default function DonnerPage() {
  const router = useRouter();
  
  // États du formulaire
  const [images, setImages] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [showQuotaAlert, setShowQuotaAlert] = useState(false);
  const [quotaAttemptMessage, setQuotaAttemptMessage] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [createdDonationId, setCreatedDonationId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<CategoryType>("Livres & Manuels");
  const [condition, setCondition] = useState<ConditionType>("TRES_BON");
  const [quantity, setQuantity] = useState(1);
  const [description, setDescription] = useState("");
  const [city, setCity] = useState("Yaoundé");
  const [neighborhood, setNeighborhood] = useState("Melen");

  // NOUVEAU : État du modal
  const [modalState, setModalState] = useState<"closed" | "loading" | "success">("closed");

  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("yg_jwt")) router.replace("/auth");
  }, [router]);

  const handleAddImageAttempt = async (e?: React.ChangeEvent<HTMLInputElement>) => {
    setSubmitError(null);
    if (images.length >= 2) {
      setShowQuotaAlert(true);
      setQuotaAttemptMessage("2 photos maximum. Supprimez-en une pour la remplacer.");
      if (e) e.target.value = "";
      return;
    }

    if (e && e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      if (file.type && !ALLOWED_IMAGE_TYPES.has(file.type.toLowerCase())) {
        setSubmitError("Format non supporté. Utilisez JPG, PNG, WEBP ou GIF.");
        e.target.value = "";
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        setSubmitError("L'image d'origine est trop lourde (max 10 Mo).");
        e.target.value = "";
        return;
      }

      const compressedFile = await compressImage(file, 1200, 0.7);
      
      const imageUrl = URL.createObjectURL(compressedFile);
      setImages((prev) => [...prev, imageUrl]);
      setImageFiles((prev) => [...prev, compressedFile]);
      setShowQuotaAlert(false);
      e.target.value = "";
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => {
      const target = prev[index];
      if (target && target.startsWith("blob:")) URL.revokeObjectURL(target);
      return prev.filter((_, i) => i !== index);
    });
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setShowQuotaAlert(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (typeof window !== "undefined" && !localStorage.getItem("yg_jwt")) {
      router.push("/auth");
      return;
    }

    if (imageFiles.length === 0) {
      setSubmitError("Veuillez ajouter au moins une photo.");
      return;
    }

    const cleanTitle = sanitizeInput(title);
    const cleanDescription = sanitizeInput(description);

    if (cleanTitle.length < 3 || cleanTitle.length > 100) {
      setSubmitError("Le titre doit contenir entre 3 et 100 caractères.");
      return;
    }
    if (cleanDescription.length < 5 || cleanDescription.length > 3000) {
      setSubmitError("La description doit contenir entre 5 et 3000 caractères.");
      return;
    }

    // OUVERTURE DU MODAL EN MODE CHARGEMENT
    setModalState("loading");

    try {
      let targetId = createdDonationId;
      if (!targetId) {
        const categoryId = categoryToIdMap[category] || 6;
        const created = await donationService.createDonation({
          title: cleanTitle, description: cleanDescription, condition, categoryId, city, neighborhood, quantity,
        });
        targetId = created.id;
        setCreatedDonationId(created.id);
      }

      await donationService.uploadImages(targetId, imageFiles);
      
      // SUCCÈS : On passe le modal en mode succès
      setModalState("success");
      setCreatedDonationId(null);
      
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erreur lors de la publication.";
      setSubmitError(msg);
      setModalState("closed"); // On ferme le modal en cas d'erreur
    }
  };

  const handleReset = () => {
    images.forEach((url) => { if (url.startsWith("blob:")) URL.revokeObjectURL(url); });
    setImages([]); setImageFiles([]); setCreatedDonationId(null);
    setSubmitError(null); setTitle(""); setDescription("");
    setModalState("closed");
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0E0D] text-[#111312] dark:text-[#F1F4F2] flex flex-col">
      <AppHeader />

      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <DonnerHeader />

          <form onSubmit={handleSubmit} className="space-y-6">
            {submitError && (
              <div
                role="alert"
                className="px-4 py-3 rounded-[12px] bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm"
              >
                {submitError}
              </div>
            )}

            <PhotoUploadSection
              images={images}
              showQuotaAlert={showQuotaAlert}
              quotaAttemptMessage={quotaAttemptMessage}
              onAddImage={handleAddImageAttempt}
              onRemoveImage={removeImage}
              onDismissAlert={() => setShowQuotaAlert(false)}
            />

            <ItemDetailsForm
              title={title}
              category={category}
              condition={condition}
              quantity={quantity}
              description={description}
              onChangeTitle={setTitle}
              onChangeCategory={setCategory}
              onChangeCondition={setCondition}
              onChangeQuantity={setQuantity}
              onChangeDescription={setDescription}
            />

            <LocationSection
              city={city}
              neighborhood={neighborhood}
              onChangeCity={setCity}
              onChangeNeighborhood={setNeighborhood}
            />

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
              <Link
                href="/explorer"
                className="inline-flex items-center justify-center h-11 px-5 rounded-[12px] text-sm font-medium text-[#5A615E] dark:text-[#A1ABA6] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] transition-colors"
              >
                Annuler
              </Link>
              <button
                type="submit"
                disabled={modalState === "loading"}
                className="h-11 px-7 rounded-[12px] bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                Publier le don
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />

      <DonationStatusModal
        isOpen={modalState !== "closed"}
        status={modalState === "success" ? "success" : "loading"}
        onClose={handleReset}
      />
    </div>
  );
}