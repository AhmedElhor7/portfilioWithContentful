import { Sparkles } from "lucide-react";
import { useI18n } from "@/components/i18n/i18n-provider";
import { formatMessage } from "@/lib/i18n/config";
import type { WelcomeProps } from "./types";

/**
 * @description Empty state shown before the visitor sends their first message.
 * The suggestions start with topics the published Contentful data can answer.
 * @param props Owner name and suggestion handler.
 * @returns The welcome panel.
 */
export function Welcome({ ownerName, onSelectQuestion }: WelcomeProps) {
  const { copy, suggestions } = useI18n().dictionary.chatbot;
  const owner = ownerName || suggestions.ownerFallback;
  const questions = suggestions.questions.map((question) => formatMessage(question, { owner }));

  return (
    <div className="chatbot-welcome">
      <span className="chatbot-welcome-mark" aria-hidden>
        <Sparkles className="chatbot-welcome-icon" />
      </span>

      <h2 className="chatbot-welcome-title">{formatMessage(copy.welcomeTitle, { owner: ownerName || copy.welcomeOwnerFallback })}</h2>

      <p className="chatbot-welcome-text">{copy.welcomeText}</p>

      <div className="chatbot-suggestions">
        <p className="eyebrow">{copy.suggestionsHeading}</p>

        <ul className="chatbot-suggestions-list">
          {questions.map((question) => (
            <li key={question}>
              <button
                type="button"
                className="chatbot-suggestion"
                onClick={() => onSelectQuestion(question)}
              >
                {question}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
