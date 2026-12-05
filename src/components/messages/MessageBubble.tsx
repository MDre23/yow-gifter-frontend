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
  const tail = isFirstOfGroup ? (isMe ? "rounded-tr-md" : "rounded-tl-md") : "";

  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"} ${isFirstOfGroup ? "mt-2" : "mt-0.5"}`}>
      <div
        className={`max-w-[85%] sm:max-w-md px-3.5 pt-2 pb-1.5 rounded-2xl text-sm leading-relaxed ${tail} ${
          isMe
            ? "bg-[#004e3e] text-white"
            : "bg-white text-slate-800 border border-slate-200/70"
        }`}
      >
        <span className="whitespace-pre-wrap break-words">{text}</span>
        <span className={`float-right ml-3 mt-1.5 flex items-center gap-0.5 text-[10px] ${isMe ? "text-white/60" : "text-slate-400"}`}>
          {timestamp}
          {isMe && (
            <>
              {isRead ? (
                <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />
              ) : isDelivered ? (
                <CheckCheck className="w-3.5 h-3.5 text-white/60" />
              ) : (
                <Check className="w-3.5 h-3.5 text-white/60" />
              )}
            </>
          )}
        </span>
      </div>
    </div>
  );
}