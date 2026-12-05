import { apiRequest } from "./api";

export type ReportReason =
  | "NO_SHOW"
  | "ASKED_FOR_MONEY"
  | "FAKE_LISTING"
  | "INAPPROPRIATE_BEHAVIOR"
  | "OTHER";

export const REPORT_REASONS: ReadonlyArray<{
  value: ReportReason;
  label: string;
}> = [
  { value: "NO_SHOW", label: "Absent au rendez-vous" },
  { value: "ASKED_FOR_MONEY", label: "A demande de l'argent" },
  { value: "FAKE_LISTING", label: "Annonce mensongere" },
  { value: "INAPPROPRIATE_BEHAVIOR", label: "Comportement inapproprie" },
  { value: "OTHER", label: "Autre" },
];

export interface ReportPayload {
  reason: ReportReason;
  details?: string;
  donationId?: number;
}

export const reportService = {
  async reportUser(
    userId: number | string,
    payload: ReportPayload
  ): Promise<void> {
    return apiRequest<void>(`/users/${userId}/reports`, {
      method: "POST",
      body: JSON.stringify({
        reason: payload.reason,
        details: payload.details || undefined,
        donationId: payload.donationId,
      }),
    });
  },
};