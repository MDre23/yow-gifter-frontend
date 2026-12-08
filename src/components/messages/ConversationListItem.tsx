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
      className={`w-full text-left flex items-center gap-3 px-4 py-3.5 transition-colors cursor-pointer ${
        isSelected
          ? "bg-[#EFF5F1] dark:bg-[#141917]"
          : "hover:bg-[#F2F3F2]/70 dark:hover:bg-[#141917]/60"
      }`}
    >
      <Avatar name={otherName} src={conversation.contactAvatarUrl} />
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-heading text-sm font-semibold text-[#111312] dark:text-[#F1F4F2] truncate">
            {otherName}
          </h4>
          <span className="text-[11px] text-[#5A615E] dark:text-[#A1ABA6] shrink-0">
            {last?.timestamp}
          </span>
        </div>
        <p className="text-xs font-medium text-[#111312]/80 dark:text-[#F1F4F2]/80 truncate mt-0.5">
          {conversation.donationTitle}
        </p>
        <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] truncate mt-0.5">
          <span>{relation}</span>
          {last?.text && ` · ${last.text}`}
        </p>
      </div>
    </button>
  );
}
