/**
 * English interface copy. This is the source shape for every other
 * dictionary, so a missing translation fails the type check. Portfolio
 * content itself comes from Contentful; only interface text lives here.
 * Use `{name}` placeholders with `formatMessage` for dynamic values.
 */
export const en = {
  layout: {
    skipToContent: "Skip to content",
    opensInNewTab: "(opens in a new tab)",
  },
  metadata: {
    fallbackSiteName: "Portfolio",
    keyword: "portfolio",
    fallbackRole: "front-end developer",
  },
  header: {
    home: "Home",
    homeWithName: "{name} — home",
    primaryNav: "Primary",
    mobileNav: "Mobile",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    nav: {
      home: "Home",
      work: "Work",
      contact: "Contact",
    },
  },
  languageSwitcher: {
    switchTo: "Switch language to {language}",
  },
  themeToggle: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  footer: {
    statementLead: "Let\u2019s make something",
    statementEmphasis: "worth reading",
    statementTrailing: ".",
    cta: "Start a conversation",
    socialHeading: "Elsewhere",
    social: {
      gitHub: "GitHub",
      linkedIn: "LinkedIn",
      email: "Email",
    },
    credit: "Built with Next.js & motion",
  },
  hero: {
    facts: {
      role: "Role",
      location: "Based in",
      status: "Status",
    },
    /** Used only when the hero entry is missing in Contentful. */
    fallback: {
      headline: "Software Developer specializing in Front-End Development",
      primaryButton: "Selected work",
      secondaryButton: "Get in touch",
    },
  },
  about: {
    label: "About",
  },
  projects: {
    label: "Work",
    title: "Selected work",
    featured: "Featured",
    demo: "Live demo",
    repository: "Repository",
    linkLabel: "{label}: {project} (opens in a new tab)",
  },
  toolkit: {
    label: "Toolkit",
    title: "What I reach for",
  },
  contact: {
    label: "Contact",
    gitHub: "GitHub profile",
    emailLabel: "Email {email}",
    /** Used only when the contact entry has no heading. */
    fallbackHeading: "Let\u2019s talk.",
  },
  notFound: {
    label: "Not found",
    titleLead: "This page went",
    titleEmphasis: "off the record",
    titleTrailing: ".",
    description: "The address may have changed, or the page was never published.",
    back: "Back to index",
    contact: "Get in touch",
  },
  chatbot: {
    labels: {
      open: "Open portfolio chat",
      close: "Close portfolio chat",
      title: "Portfolio assistant",
      subtitle: "AI · Published portfolio content",
      subtitleWithOwner: "Ask about {owner}",
      dialog: "Portfolio assistant",
      dialogWithOwner: "Portfolio assistant for {owner}",
      inputLabel: "Message",
      inputPlaceholder: "Ask about me.",
      send: "Send message",
      startVoice: "Start voice input",
      stopVoice: "Stop voice input",
      retry: "Retry",
      reset: "Start a new chat",
      dismissError: "Dismiss error",
      conversation: "Conversation",
      userMessage: "You",
      assistantMessage: "Portfolio assistant",
    },
    copy: {
      welcomeTitle: "Hi — I can help you explore {owner}.",
      welcomeOwnerFallback: "this portfolio",
      welcomeText:
        "Ask about projects, technologies, background, contact details, or availability. I only answer from the published portfolio content.",
      suggestionsHeading: "Try asking",
      launcherHint: "Ask my portfolio",
      typing: "Portfolio assistant is typing…",
      composerHint: "Enter to send · Shift + Enter for a new line",
      listeningHint: "Listening… tap the mic again to stop",
      voiceDenied: "Microphone access was blocked. Allow it in your browser to use voice input.",
      voiceNoMic: "No microphone was found. Connect one or type your question.",
      voiceNetwork:
        "This browser could not reach its speech service. Try Chrome, Edge or Safari online, or type your question.",
      voiceError: "Voice input did not work. Please try again or type your question.",
      opensInNewTab: " (opens in a new tab)",
      genericError: "The assistant could not answer right now. Please try again.",
    },
    /** Starter questions grounded in the Contentful models that exist. */
    suggestions: {
      ownerFallback: "the portfolio owner",
      questions: [
        "Who is {owner}?",
        "What projects are in the portfolio?",
        "Which technologies are used?",
        "How can I get in touch?",
        "Is {owner} available for opportunities?",
      ],
    },
    /** Visitor-safe messages returned by `POST /api/chat`. */
    errors: {
      rateLimited: "Too many messages. Please wait a moment and try again.",
      tooLarge: "The request is too large.",
      badRequest: "The request could not be understood.",
      emptyMessage: "Please enter a message.",
      conversationTooLong: "This conversation is too long. Start a new chat and try again.",
      messageTooLong: "Messages must be {max} characters or fewer.",
      contentUnavailable: "The portfolio content is temporarily unavailable. Please try again later.",
      notConfigured: "The portfolio assistant is not configured yet.",
      busy: "The assistant is busy right now. Please try again in a moment.",
      failed: "The assistant could not answer right now. Please try again.",
    },
  },
};

export type Dictionary = typeof en;
