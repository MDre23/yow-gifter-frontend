"use client";

import { useState, useEffect, useCallback } from "react";
import { CheckCircle2 } from "lucide-react"; 
import AppHeader from "@/components/layout/AppHeader";
import EmptyState from "@/components/ui/EmptyState";

import { authService } from "@/services/auth.service";
import { conversationService, ConversationItem, MessageItem } from "@/services/conversation.service";
import { donationService, formatImageUrl } from "@/services/donation.service";
import type { ChatMessage, Conversation } from "@/types";
import { ConversationList, ConversationView } from "@/components/messages";

type Appointment = NonNullable<Conversation["appointment"]>;

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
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
      })),
    []
  );

  // Chargement des conversations réelles depuis le backend
  useEffect(() => {
    async function loadConversations() {
      try {
        const [meResult, convResult] = await Promise.allSettled([
          authService.getMe(),
          conversationService.getMyConversations(),
        ]);
        if (meResult.status === "fulfilled" && meResult.value?.id) {
          setCurrentUserId(String(meResult.value.id));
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
                ? [
                    {
                      id: `msg-last-${item.id}`,
                      senderId: String(item.contact.id),
                      senderName: item.contact.firstName || item.contact.username,
                      text: item.lastMessage,
                      timestamp: new Date(item.lastMessageAt).toLocaleTimeString("fr-FR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      }),
                    },
                  ]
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

    loadConversations();
  }, []);

  const selected = conversations.find((c) => c.id === selectedId) ?? null;
  const showChat = selected !== null || closedNotice;

  const updateConversation = useCallback(
    (id: string, change: (c: Conversation) => Conversation) =>
      setConversations((prev) => prev.map((c) => (c.id === id ? change(c) : c))),
    []
  );

  // Rafraîchissement régulier des messages de la conversation sélectionnée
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
    } catch {
      // Garder les messages locaux
    }
  };

  const handleAddMessage = async (id: string, msg: ChatMessage) => {
    setActionError(null);
    updateConversation(id, (c) => ({ ...c, messages: [...c.messages, msg] }));
    try {
      const saved = await conversationService.sendMessage(id, msg.text);
      updateConversation(id, (c) => ({
        ...c,
        messages: c.messages.map((m) =>
          m.id === msg.id
            ? {
                ...m,
                id: String(saved.id),
                timestamp: new Date(saved.sentAt).toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              }
            : m
        ),
      }));
    } catch (err: unknown) {
      setActionError(
        err instanceof Error ? err.message : "Impossible d'envoyer le message."
      );
    }
  };

  const handleSaveAppointment = async (id: string, appointment: Appointment, sysMsg: ChatMessage) => {
    setActionError(null);
    updateConversation(id, (c) => ({
      ...c,
      appointment,
      messages: [...c.messages, sysMsg],
    }));
    try {
      await conversationService.sendMessage(id, sysMsg.text);
    } catch (err: unknown) {
      setActionError(
        err instanceof Error ? err.message : "Impossible d'enregistrer le rendez-vous."
      );
    }
  };

  const handleMarkAsGiven = async (id: string) => {
    setActionError(null);
    const targetConv = conversations.find((c) => c.id === id);
    if (targetConv && targetConv.donationId) {
      try {
        await donationService.updateStatus(targetConv.donationId, "GIVEN");
      } catch (err: unknown) {
        setActionError(
          err instanceof Error
            ? err.message
            : "Impossible de clôturer le don. Vérifiez que vous êtes bien le donateur."
        );
        return;
      }
    }
    setConversations((prev) => prev.filter((c) => c.id !== id));
    setSelectedId(null);
    setClosedNotice(true);
  };

  return (
    <div className="h-[calc(100dvh-var(--mobile-nav-h))] lg:h-dvh flex flex-col overflow-hidden bg-slate-100">
      {/* Header uniquement sur PC */}
      <div className="hidden lg:block shrink-0">
        <AppHeader />
      </div>

      {/* La messagerie descend proprement sous le header sur PC et prend TOUT l'espace restant */}
      <div className="flex-1 min-h-0 w-full lg:pt-20">
        <div className="h-full max-w-6xl w-full mx-auto bg-white lg:rounded-t-3xl lg:border lg:border-b-0 border-slate-200/70 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Liste */}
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

          {/* Chat */}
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
                currentUserId={currentUserId}
                onBack={() => setSelectedId(null)}
                onAddMessage={(msg) => handleAddMessage(selected.id, msg)}
                onSaveAppointment={(appt, msg) =>
                  handleSaveAppointment(selected.id, appt, msg)
                }
                onMarkAsGiven={() => handleMarkAsGiven(selected.id)}
              />
            ) : closedNotice ? (
              <EmptyState
                icon={<CheckCircle2 className="w-6 h-6 opacity-70 text-emerald-700" />}
                title="Don remis avec succès"
                description="La conversation est clôturée."
                actionLabel="Retour aux conversations"
                onAction={() => setClosedNotice(false)}
                secondaryLabel="Explorer les dons"
                secondaryHref="/explorer"
              />
            ) : (
              <EmptyState
                title="Vos messages"
                description="Sélectionnez une conversation."
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}