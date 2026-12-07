"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { formatNow, getParticipants } from "@/lib/chat";
import type { ChatMessage, Conversation } from "@/types";
import type { AppointmentItem } from "@/services/appointment.service";
import AppointmentBar from "./AppointmentBar";
import ChatHeader from "./ChatHeader";
import ChatWindow from "./ChatWindow";
import DonationBanner from "./DonationBanner";

interface ConversationViewProps {
  conversation: Conversation;
  appointment: AppointmentItem | null;
  currentUserId: string;
  onBack: () => void;
  onAddMessage: (msg: ChatMessage) => void;
  onSaveAppointment: (scheduledAtIso: string, location: string) => Promise<void>;
}

export default function ConversationView({
  conversation,
  appointment,
  currentUserId,
  onBack,
  onAddMessage,
  onSaveAppointment,
}: ConversationViewProps) {
  const { isDonor, myName, otherName, otherRole } = getParticipants(conversation, currentUserId);

  const [newMessage, setNewMessage] = useState("");
  
  // Correction ici : le formulaire est toujours FERMÉ au départ
  const [isEditing, setIsEditing] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    onAddMessage({
      id: `msg-${Date.now()}`,
      senderId: currentUserId,
      senderName: myName,
      text: newMessage.trim(),
      timestamp: formatNow(),
    });
    setNewMessage("");
  };

  const handleSave = async (scheduledAtIso: string, location: string) => {
    await onSaveAppointment(scheduledAtIso, location);
    const sysMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: "system",
      senderName: "Systeme",
      text: `Rendez-vous convenu le ${formatIso(scheduledAtIso)} au lieu suivant : ${location}.`,
      timestamp: formatNow(),
      isSystem: true,
    };
    onAddMessage(sysMsg);
    setIsEditing(false); // On referme le formulaire après sauvegarde
  };

  return (
    <ChatWindow
      header={
        <ChatHeader name={otherName} subtitle={otherRole} onBack={onBack}>
          {appointment && (
            <Link
              href="/rendez-vous"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#e6f0ee] px-3.5 text-xs font-medium text-[#004e3e] transition-colors hover:bg-[#d7e5e2]"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Voir le rendez-vous</span>
              <span className="sm:hidden">RDV</span>
            </Link>
          )}
        </ChatHeader>
      }
      banner={
        <DonationBanner
          image={conversation.donationImage}
          title={conversation.donationTitle}
          href={`/dons/${conversation.donationId}`}
        />
      }
      pinned={
        <AppointmentBar
          appointment={appointment}
          isEditing={isEditing}
          onToggleEdit={() => setIsEditing((v) => !v)}
          onSave={handleSave}
        />
      }
      messages={conversation.messages}
      currentUserId={currentUserId}
      newMessage={newMessage}
      onChangeMessage={setNewMessage}
      onSendMessage={handleSend}
    />
  );
}

function formatIso(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}