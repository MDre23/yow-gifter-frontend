import { apiRequest } from "./api";

export interface DonationItem {
  id: number;
  title: string;
  description: string;
  condition: "NEUF" | "COMME_NEUF" | "TRES_BON" | "BON" | "POUR_PIECES";
  status: "AVAILABLE" | "RESERVED" | "GIVEN" | "SUSPENDED";
  city: string;
  neighborhood: string;
  quantity: number;
  categoryId: number;
  categoryName: string;
  categorySlug: string;
  donor: {
    id: number;
    username: string;
    firstName: string;
    city: string;
    neighborhood: string;
    bio?: string;
    avatarUrl?: string;
    isVerified: boolean;
  };
  imageUrls: string[];
  waitingRequestsCount: number;
  createdAt: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";
const API_ORIGIN = API_BASE_URL.replace(/\/api\/v1\/?$/, "");

export const DEFAULT_DONATION_IMAGE = "/images/imgf_objets.png";

// Fonction utilitaire pour corriger l'URL des images
export const formatImageUrl = (url?: string | null): string => {
  if (!url) return DEFAULT_DONATION_IMAGE;
  if (url.startsWith("http") || url.startsWith("blob:") || url.startsWith("data:")) return url;
  return `${API_ORIGIN}${url.startsWith("/") ? "" : "/"}${url}`;
};

const normalizeDonationImages = (d: DonationItem): DonationItem => ({
  ...d,
  imageUrls:
    d.imageUrls && d.imageUrls.length > 0
      ? d.imageUrls.map(formatImageUrl)
      : [DEFAULT_DONATION_IMAGE],
});

export const donationService = {
  async getDonations(params?: {
    categoryId?: number;
    neighborhood?: string;
    q?: string;
    status?: string;
    page?: number;
    size?: number;
  }): Promise<PageResponse<DonationItem>> {
    const response = await apiRequest<PageResponse<DonationItem>>("/donations", {
      params: params as Record<string, string | number>,
    });

    if (response && response.content) {
      response.content = response.content.map(normalizeDonationImages);
    }
    return response;
  },

  async getMyDonations(): Promise<DonationItem[]> {
    const list = await apiRequest<DonationItem[]>("/donations/my");
    return Array.isArray(list) ? list.map(normalizeDonationImages) : [];
  },

  async getDonationById(id: number | string): Promise<DonationItem> {
    const donation = await apiRequest<DonationItem>(`/donations/${id}`);
    return normalizeDonationImages(donation);
  },

  async createDonation(data: {
    title: string;
    description: string;
    condition: string;
    categoryId: number;
    city?: string;
    neighborhood: string;
    quantity?: number;
  }): Promise<DonationItem> {
    return apiRequest<DonationItem>("/donations", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async updateStatus(
    donationId: number | string,
    status: "AVAILABLE" | "RESERVED" | "GIVEN" | "SUSPENDED"
  ): Promise<DonationItem> {
    const updated = await apiRequest<DonationItem>(
      `/donations/${donationId}/status?status=${encodeURIComponent(status)}`,
      { method: "PATCH" }
    );
    return normalizeDonationImages(updated);
  },

  async uploadImages(donationId: number | string, files: File[]): Promise<DonationItem> {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });

    const updated = await apiRequest<DonationItem>(`/donations/${donationId}/images`, {
      method: "POST",
      body: formData,
    });
    return normalizeDonationImages(updated);
  },
};