import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/magnetic";
import { Parallax } from "@/components/motion/parallax";
import { ScrambleText } from "@/components/motion/scramble-text";
import { SectionReveal } from "@/components/motion/section-reveal/section-reveal";
import { ButtonLink } from "@/components/ui/button";
import { DEFAULT_LOCALE, formatMessage } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  CONTACT_PARALLAX_DISTANCE,
  CONTACT_REVEAL_DIRECTION,
  CONTACT_SECTION_ID,
} from "./defines";
import type { ContactProps } from "./types";

/**
 * @description Closing section with the contact heading, message and the
 * actions that are actually configured (email and/or GitHub).
 * @param props Resolved heading, contact details, section index and the interface locale.
 * @returns The revealed contact section.
 */
export function Contact({
  heading,
  message,
  email,
  gitHubUrl,
  index,
  locale = DEFAULT_LOCALE,
}: ContactProps) {
  const copy = getDictionary(locale).contact;

  return (
    <SectionReveal
      id={CONTACT_SECTION_ID}
      direction={CONTACT_REVEAL_DIRECTION}
      className="contact-section"
      labelledBy={`${CONTACT_SECTION_ID}-title`}
    >
      <Parallax
        distance={CONTACT_PARALLAX_DISTANCE}
        className="shell contact-inner"
      >
        <p className="eyebrow section-eyebrow">
          <span className="text-accent">{index}</span>
          <span aria-hidden className="eyebrow-rule" />
          {copy.label}
        </p>

        <h2 id={`${CONTACT_SECTION_ID}-title`} className="contact-heading">
          <ScrambleText text={heading} />
        </h2>

        {message ? (
          <p className="section-lede contact-message">{message}</p>
        ) : null}

        {email || gitHubUrl ? (
          <div className="action-row contact-actions">
            {email ? (
              <Magnetic>
                <ButtonLink
                  href={`mailto:${email}`}
                  size="lg"
                  aria-label={formatMessage(copy.emailLabel, { email })}
                >
                  {email}
                </ButtonLink>
              </Magnetic>
            ) : null}
            {gitHubUrl ? (
              <Magnetic>
                <ButtonLink
                  href={gitHubUrl}
                  external
                  size="lg"
                  variant="outline"
                >
                  {copy.gitHub}
                  <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                </ButtonLink>
              </Magnetic>
            ) : null}
          </div>
        ) : null}
      </Parallax>
    </SectionReveal>
  );
}
