"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import AppHeader from "@/components/layout/AppHeader";
import EmptyState from "@/components/ui/EmptyState";

import { authService } from "@/services/auth.service";
import { conversationService, ConversationItem, MessageItem } from "@/services/conversation.service";
import { donationService, formatImageUrl } from "@/services/donation.service";
import { appointmentService, type AppointmentItem } from "@/services/appointment.service";
import type { ChatMessage, Conversation } from "@/types";
import { ConversationList, ConversationView } from "@/components/messages";

export default function MessagesContent() {
  const searchParams = useSearchParams();
  const convIdFromUrl = searchParams.get("conv");
  const donationIdFromUrl = searchParams.get("donation");

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [appointmentsByConv, setAppointmentsByConv] = useState<Record<string, AppointmentItem>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [closedNotice, setClosedNotice] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string>("usr-current");
  const [loading, setLoading] = useState(true);
  const [actionError, setActionError] = useState<string | null>(null);

  const mapMessages = useCallback(
    (msgList: MessageItem[], myId: string): ChatMessage[] =>
      msgList.map((m) => ({
        id: String(m.id),
        senderId: m.isMine ? myId : String(m.senderId),
        senderName: m.senderName,
        text: m.content,
        timestamp: new Date(m.sentAt).toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isSystem: m.content.startsWith("Rendez-vous convenu"),
        isDelivered: m.isDelivered,
        isRead: m.isRead,
      })),
    []
  );

  useEffect(() => {
    async function loadData() {
      try {
        const [meResult, convResult, apptResult] = await Promise.allSettled([
          authService.getMe(),
          conversationService.getMyConversations(),
          appointmentService.getMine(),
        ]);

        if (meResult.status === "fulfilled" && meResult.value?.id) {
          setCurrentUserId(String(meResult.value.id));
        }

        if (apptResult.status === "fulfilled" && Array.isArray(apptResult.value)) {
          const map: Record<string, AppointmentItem> = {};
          for (const a of apptResult.value) {
            map[String(a.conversationId)] = a;
          }
          setAppointmentsByConv(map);
        }

        const convList = convResult.status === "fulfilled" ? convResult.value : [];
        if (convList && Array.isArray(convList) && convList.length > 0) {
          const mapped: Conversation[] = convList.map((item: ConversationItem) => {
            const hasLastMsg = Boolean(item.lastMessage && item.lastMessage.trim());
            return {
              id: String(item.id),
              donationId: String(item.donationId),
              donationTitle: item.donationTitle,
              donationImage: formatImageUrl(item.donationImageUrl),
              donorId: item.donorId ? String(item.donorId) : "donor",
              donorName: item.donorName || "Donateur",
              beneficiaryId: item.beneficiaryId ? String(item.beneficiaryId) : String(item.contact.id),
              beneficiaryName: item.beneficiaryName || item.contact.firstName || item.contact.username,
              status: item.donationStatus === "GIVEN" ? "CONCLUDED" : "ACTIVE",
              messages: hasLastMsg
                ? [{
                    id: `msg-last-${item.id}`,
                    senderId: String(item.contact.id),
                    senderName: item.contact.firstName || item.contact.username,
                    text: item.lastMessage,
                    timestamp: new Date(item.lastMessageAt).toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    }),
                  }]
                : [],
            };
          });
          setConversations(mapped);
        } else {
          setConversations([]);
        }
      } catch {
        setConversations([]);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Auto-sélection de la conversation basée sur l'URL (?conv=... ou ?donation=...)
  useEffect(() => {
    if (loading || conversations.length === 0) return;

    if (convIdFromUrl && conversations.some(c => c.id === convIdFromUrl)) {
      setSelectedId(convIdFromUrl);
    } else if (donationIdFromUrl) {
      const found = conversations.find(c => c.donationId === donationIdFromUrl);
      if (found) setSelectedId(found.id);
    }
  }, [loading, conversations, convIdFromUrl, donationIdFromUrl]);

  const selected = conversations.find((c) => c.id === selectedId) ?? null;
  const showChat = selected !== null || closedNotice;

  const updateConversation = useCallback(
    (id: string, change: (c: Conversation) => Conversation) =>
      setConversations((prev) => prev.map((c) => (c.id === id ? change(c) : c))),
    []
  );

  useEffect(() => {
    if (!selectedId) return;
    let active = true;
    const refresh = async () => {
      try {
        const msgList = await conversationService.getMessages(selectedId);
        if (active && Array.isArray(msgList)) {
          updateConversation(selectedId, (c) => ({
            ...c,
            messages: mapMessages(msgList, currentUserId),
          }));
        }
      } catch {}
    };
    const interval = setInterval(refresh, 5000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [selectedId, currentUserId, mapMessages, updateConversation]);

  const handleSelect = async (id: string) => {
    setClosedNotice(false);
    setActionError(null);
    setSelectedId(id);

    try {
      const msgList = await conversationService.getMessages(id);
      if (Array.isArray(msgList)) {
        updateConversation(id, (c) => ({
          ...c,
          messages: mapMessages(msgList, currentUserId),
        }));
      }
    } catch {}
  };

  const handleAddMessage = async (id: string, msg: ChatMessage) => {
    setActionError(null);
    
    const optimisticMsg = { ...msg, isDelivered: false, isRead: false };
    updateConversation(id, (c) => ({ ...c, messages: [...c.messages, optimisticMsg] }));
    
    try {
      const saved = await conversationService.sendMessage(id, msg.text);
      updateConversation(id, (c) => ({
        ...c,
        messages: c.messages.map((m) =>
          m.id === msg.id
            ? {
                ...m,
                id: String(saved.id),
                isDelivered: true,
                timestamp: new Date(saved.sentAt).toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              }
            : m
        ),
      }));
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : "Impossible d'envoyer le message.");
      // Optionnel : retirer le message optimiste en cas d'échec
    }
  };

  const handleSaveAppointment = async (
    conversationId: string,
    scheduledAtIso: string,
    location: string
  ) => {
    setActionError(null);
    try {
      const saved = await appointmentService.schedule(conversationId, scheduledAtIso, location);
      setAppointmentsByConv((prev) => ({ ...prev, [conversationId]: saved }));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Impossible d'enregistrer le rendez-vous.";
      setActionError(msg);
      throw err;
    }
  };

  return (
    <div className="h-[calc(100dvh-var(--mobile-nav-h))] lg:h-dvh flex flex-col overflow-hidden bg-[#f4f6f5]">
      <div className="hidden lg:block shrink-0">
        <AppHeader />
      </div>

      <div className="flex-1 min-h-0 w-full lg:pt-20">
        <div className="h-full max-w-6xl w-full mx-auto bg-white lg:rounded-t-3xl lg:border lg:border-b-0 border-slate-200/70 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div
            className={`lg:col-span-4 lg:border-r border-slate-100 min-h-0 h-full flex flex-col ${
              showChat ? "hidden lg:flex" : "flex"
            }`}
          >
            {loading ? (
              <div className="divide-y divide-slate-100" aria-busy="true">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3 px-4 py-3.5 animate-pulse">
                    <div className="w-11 h-11 rounded-full bg-slate-100" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 w-1/3 rounded-full bg-slate-100" />
                      <div className="h-3 w-2/3 rounded-full bg-slate-100" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <ConversationList
                conversations={conversations}
                currentUserId={currentUserId}
                selectedId={selectedId}
                onSelect={handleSelect}
              />
            )}
          </div>

          <div
            className={`lg:col-span-8 min-h-0 h-full flex flex-col ${
              showChat ? "flex" : "hidden lg:flex"
            }`}
          >
            {actionError && (
              <div role="alert" className="mx-3 mt-3 px-4 py-2.5 rounded-2xl bg-red-50 text-red-700 text-sm">
                {actionError}
              </div>
            )}
            {selected ? (
              <ConversationView
                key={selected.id}
                conversation={selected}
                appointment={appointmentsByConv[selected.id] ?? null}
                currentUserId={currentUserId}
                onBack={() => setSelectedId(null)}
                onAddMessage={(msg) => handleAddMessage(selected.id, msg)}
                onSaveAppointment={(iso, loc) => handleSaveAppointment(selected.id, iso, loc)}
              />
            ) : closedNotice ? (
              <EmptyState
                icon={<CheckCircle2 className="w-6 h-6 opacity-70 text-emerald-700" />}
                title="Don remis avec succes"
                description="La conversation est cloturee."
                actionLabel="Retour aux conversations"
                onAction={() => setClosedNotice(false)}
                secondaryLabel="Explorer les dons"
                secondaryHref="/explorer"
              />
            ) : (
              <EmptyState
                title="Vos messages"
                description="Selectionnez une conversation pour fixer un rendez-vous."
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}