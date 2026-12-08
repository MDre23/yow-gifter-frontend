import { Check, CheckCheck } from "lucide-react";

interface MessageBubbleProps {
  text: string;
  timestamp: string;
  isMe: boolean;
  isFirstOfGroup: boolean;
  isRead?: boolean;
  isDelivered?: boolean;
}

export default function MessageBubble({
  text,
  timestamp,
  isMe,
  isFirstOfGroup,
  isRead = false,
  isDelivered = false,
}: MessageBubbleProps) {
  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"} ${isFirstOfGroup ? "mt-2.5" : "mt-1"}`}>
      <div
        className={`max-w-[85%] sm:max-w-md px-3.5 py-2 rounded-[16px] text-sm leading-relaxed ${
          isMe
            ? "bg-[#0A5C46] dark:bg-[#10B981] text-white dark:text-[#07241B]"
            : "bg-[#FFFFFF] dark:bg-[#141917] text-[#111312] dark:text-[#F1F4F2] border border-[#E5E7E6] dark:border-[#262F2B]"
        }`}
      >
        <span className="whitespace-pre-wrap break-words">{text}</span>
        <span
          className={`float-right ml-3 mt-1.5 flex items-center gap-0.5 text-[10px] ${
            isMe ? "text-white/75 dark:text-[#07241B]/75" : "text-[#5A615E] dark:text-[#A1ABA6]"
          }`}
        >
          {timestamp}
          {isMe && (
            <>
              {isRead ? (
                <CheckCheck className="w-3.5 h-3.5" />
              ) : isDelivered ? (
                <CheckCheck className="w-3.5 h-3.5 opacity-80" />
              ) : (
                <Check className="w-3.5 h-3.5 opacity-80" />
              )}
            </>
          )}
        </span>
      </div>
    </div>
  );
}
