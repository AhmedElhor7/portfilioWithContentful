"use client";

import * as React from "react";
import { Mic, Send, Square } from "lucide-react";
import { useI18n } from "@/components/i18n/i18n-provider";
import { LOCALE_SETTINGS } from "@/lib/i18n/config";
import type { MessageInputProps } from "./types";

/** Minimal Web Speech API shape; these types are not in TypeScript's DOM lib. */
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function getSpeechRecognition(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;

  const speechWindow = window as typeof window & {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };

  return speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition ?? null;
}

const subscribeToNothing = () => () => {};

/**
 * @description Composer with Enter-to-send and Shift+Enter for a new line. The
 * textarea grows up to a small cap so long questions stay readable. When the
 * browser supports speech recognition, a mic button dictates into the
 * textarea; the visitor still reviews the text and presses Send.
 * @param props Sending state, length limit and submit handler.
 * @returns The message form.
 */
export function MessageInput({ isSending, maxLength, onSend }: MessageInputProps) {
  const { locale, dictionary } = useI18n();
  const { labels, copy } = dictionary.chatbot;
  /** Friendly copy for the SpeechRecognition error codes visitors can act on. */
  const voiceErrors: Record<string, string> = {
    "not-allowed": copy.voiceDenied,
    "service-not-allowed": copy.voiceDenied,
    "audio-capture": copy.voiceNoMic,
    network: copy.voiceNetwork,
  };
  const [message, setMessage] = React.useState("");
  // Server snapshot is false so server and client markup match on hydration.
  const voiceSupported = React.useSyncExternalStore(
    subscribeToNothing,
    () => getSpeechRecognition() !== null,
    () => false,
  );
  const [isListening, setIsListening] = React.useState(false);
  const [voiceError, setVoiceError] = React.useState<string | null>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const recognitionRef = React.useRef<SpeechRecognitionLike | null>(null);
  const canSend = message.trim().length > 0 && !isSending;

  React.useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";

    if (textarea.scrollHeight > 0) {
      textarea.style.height = `${Math.min(textarea.scrollHeight, 112)}px`;
    }
  }, [message]);

  React.useEffect(() => () => recognitionRef.current?.abort(), []);

  const stopListening = () => {
    recognitionRef.current?.stop();
  };

  const startListening = () => {
    const SpeechRecognition = getSpeechRecognition();
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    const baseText = message.trim();

    recognition.lang = LOCALE_SETTINGS[locale].speechLang;
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results, (result) => result[0]?.transcript ?? "")
        .join("")
        .trim();

      setMessage([baseText, transcript].filter(Boolean).join(" ").slice(0, maxLength));
    };

    recognition.onerror = (event) => {
      if (event.error === "aborted" || event.error === "no-speech") return;

      setVoiceError(voiceErrors[event.error] ?? copy.voiceError);
    };

    recognition.onend = () => {
      recognitionRef.current = null;
      setIsListening(false);
      textareaRef.current?.focus();
    };

    setVoiceError(null);

    try {
      recognition.start();
      recognitionRef.current = recognition;
      setIsListening(true);
    } catch {
      setVoiceError(copy.voiceError);
    }
  };

  const submit = () => {
    if (!canSend) return;

    stopListening();
    const content = message.trim();
    setMessage("");
    onSend(content);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;

    event.preventDefault();
    submit();
  };

  const hint = voiceError ?? (isListening ? copy.listeningHint : copy.composerHint);

  return (
    <div className="chatbot-composer">
      <form className="chatbot-composer-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="chatbot-message">
          {labels.inputLabel}
        </label>

        <textarea
          ref={textareaRef}
          id="chatbot-message"
          name="message"
          rows={1}
          value={message}
          maxLength={maxLength}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={labels.inputPlaceholder}
          className="chatbot-textarea"
          autoFocus
        />

        {voiceSupported ? (
          <button
            type="button"
            className="chatbot-mic"
            aria-label={isListening ? labels.stopVoice : labels.startVoice}
            aria-pressed={isListening}
            disabled={isSending}
            onClick={isListening ? stopListening : startListening}
          >
            {isListening ? (
              <Square className="chatbot-mic-icon" aria-hidden />
            ) : (
              <Mic className="chatbot-mic-icon" aria-hidden />
            )}
          </button>
        ) : null}

        <button
          type="submit"
          className="chatbot-send"
          aria-label={labels.send}
          disabled={!canSend}
        >
          <Send className="chatbot-send-icon" aria-hidden />
        </button>
      </form>

      <p className="chatbot-hint" aria-live="polite" data-error={voiceError ? "" : undefined}>
        {hint}
      </p>
    </div>
  );
}
