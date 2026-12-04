"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/layout/AppHeader";
import Footer from "@/components/layout/Footer";
import { CategoryType, ConditionType } from "@/types";
import { donationService } from "@/services/donation.service";
import {
  DonnerHeader,
  PhotoUploadSection,
  ItemDetailsForm,
  LocationSection,
  DonationSuccess,
} from "@/components/donner";

const categoryToIdMap: Record<CategoryType, number> = {
  "Livres & Manuels": 1,
  "Vêtements & Textiles": 2,
  "Mobilier & Logement": 3,
  "Informatique & Tech": 4,
  "Équipements domestiques": 5,
  "Autres": 6,
};

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
]);

function sanitizeInput(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim();
}

export default function DonnerPage() {
  const router = useRouter();

  const [images, setImages] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [showQuotaAlert, setShowQuotaAlert] = useState(false);
  const [quotaAttemptMessage, setQuotaAttemptMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [createdDonationId, setCreatedDonationId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<CategoryType>("Livres & Manuels");
  const [condition, setCondition] = useState<ConditionType>("TRES_BON");
  const [quantity, setQuantity] = useState(1);
  const [description, setDescription] = useState("");
  const [city] = useState("Yaoundé");
  const [neighborhood, setNeighborhood] = useState("Melen");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("yg_jwt")) {
      router.replace("/auth");
    }
  }, [router]);

  const handleAddImageAttempt = (e?: React.ChangeEvent<HTMLInputElement>) => {
    setSubmitError(null);
    if (images.length >= 2) {
      setShowQuotaAlert(true);
      setQuotaAttemptMessage(
        "2 photos maximum. Supprimez-en une pour la remplacer."
      );
      if (e) e.target.value = "";
      return;
    }

    if (e && e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      if (file.type && !ALLOWED_IMAGE_TYPES.has(file.type.toLowerCase())) {
        setSubmitError("Format d'image non supporté. Utilisez JPG, PNG, WEBP ou GIF.");
        e.target.value = "";
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setSubmitError("L'image est trop lourde. Veuillez choisir une image de moins de 5 Mo.");
        e.target.value = "";
        return;
      }

      const imageUrl = URL.createObjectURL(file);
      setImages((prev) => [...prev, imageUrl]);
      setImageFiles((prev) => [...prev, file]);
      setShowQuotaAlert(false);
      e.target.value = "";
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => {
      const target = prev[index];
      if (target && target.startsWith("blob:")) {
        URL.revokeObjectURL(target);
      }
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
      setSubmitError("Veuillez ajouter au moins une photo pour illustrer votre don.");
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

    setLoading(true);
    try {
      let targetId = createdDonationId;
      if (!targetId) {
        const categoryId = categoryToIdMap[category] || 6;
        const created = await donationService.createDonation({
          title: cleanTitle,
          description: cleanDescription,
          condition,
          categoryId,
          city,
          neighborhood,
          quantity: Math.max(1, Math.min(100, quantity)),
        });
        targetId = created.id;
        setCreatedDonationId(created.id);
      }

      await donationService.uploadImages(targetId, imageFiles);
      setSubmitted(true);
      setCreatedDonationId(null);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Erreur lors de la publication sur le serveur. Vérifiez votre connexion.";
      setSubmitError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    images.forEach((url) => {
      if (url.startsWith("blob:")) URL.revokeObjectURL(url);
    });
    setSubmitted(false);
    setImages([]);
    setImageFiles([]);
    setCreatedDonationId(null);
    setSubmitError(null);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="min-h-screen bg-[#f4f6f5] flex flex-col">
      <AppHeader />

      <main className="flex-1 pt-20 sm:pt-24 pb-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <DonnerHeader />

          {submitted ? (
            <DonationSuccess onReset={handleReset} />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {submitError && (
                <div
                  role="alert"
                  className="px-4 py-3 rounded-2xl bg-red-50 text-red-700 text-sm"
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
                onChangeNeighborhood={setNeighborhood}
              />

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
                <Link
                  href="/explorer"
                  className="inline-flex items-center justify-center h-12 px-5 rounded-full text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Annuler
                </Link>
                <button
                  type="submit"
                  disabled={loading}
                  className="h-12 px-8 rounded-full bg-[#004e3e] hover:bg-[#0d6854] text-white text-sm font-medium transition-colors cursor-pointer disabled:opacity-60"
                >
                  {loading ? "Publication…" : "Publier"}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}