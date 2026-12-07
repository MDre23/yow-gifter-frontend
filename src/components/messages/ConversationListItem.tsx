import Avatar from "@/components/ui/Avatar";
import { getParticipants } from "@/lib/chat";
import type { Conversation } from "@/types";

interface ConversationListItemProps {
  conversation: Conversation;
  currentUserId: string;
  isSelected: boolean;
  onSelect: () => void;
}

export default function ConversationListItem({
  conversation,
  currentUserId,
  isSelected,
  onSelect,
}: ConversationListItemProps) {
  const { otherName, relation } = getParticipants(conversation, currentUserId);
  const last = conversation.messages[conversation.messages.length - 1];

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full text-left flex items-center gap-3 px-4 py-3 transition-colors cursor-pointer ${
        isSelected ? "bg-slate-100" : "bg-white hover:bg-slate-50"
      }`}
    >
      {/* On passe l'avatarUrl ici */}
      <Avatar name={otherName} src={conversation.contactAvatarUrl} />
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="text-sm font-semibold text-slate-900 truncate">{otherName}</h4>
          <span className="text-[11px] text-slate-400 shrink-0">{last?.timestamp}</span>
        </div>
        <p className="text-xs text-slate-600 truncate">
          {conversation.donationTitle}
        </p>
        <p className="text-xs text-slate-400 truncate mt-0.5">
          <span className="text-slate-500">{relation}</span>
          {last?.text && ` · ${last.text}`}
        </p>
      </div>
    </button>
  );
}