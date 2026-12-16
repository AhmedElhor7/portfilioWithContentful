import { Sparkles } from "lucide-react";
import { useI18n } from "@/components/i18n/i18n-provider";

/**
 * @description Assistant typing feedback. The visible dots are decorative; the
 * status text is announced to assistive technology.
 * @returns The typing indicator row.
 */
export function TypingIndicator() {
  const { copy } = useI18n().dictionary.chatbot;
  return (
    <div className="chatbot-message" role="status">
      <span className="chatbot-avatar" aria-hidden>
        <Sparkles className="chatbot-avatar-icon" />
      </span>

      <div className="chatbot-bubble chatbot-bubble-assistant chatbot-typing" aria-hidden>
        <span className="chatbot-typing-dot" />
        <span className="chatbot-typing-dot" />
        <span className="chatbot-typing-dot" />
      </div>

      <span className="sr-only">{copy.typing}</span>
    </div>
  );
}
