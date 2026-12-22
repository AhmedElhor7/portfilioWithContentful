import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/motion/magnetic";
import { MaskReveal } from "@/components/motion/mask-reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { ButtonLink } from "@/components/ui/button";
import { ContentfulImage } from "@/components/ui/contentful-image";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getDictionary, type Dictionary } from "@/lib/i18n/get-dictionary";
import type { SiteSettings } from "@/types";
import {
  HERO_HIGHLIGHT_WORDS,
  HERO_PROFILE_IMAGE,
  HERO_SECTION_ID,
} from "./defines";
import type { HeroFact, HeroProps } from "./types";

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

/**
 * @description Renders a hero call to action, using a plain anchor for external
 * destinations so the browser handles navigation and new-tab behaviour.
 * @param props Destination, label and button styling.
 * @returns The call-to-action button.
 */
function HeroAction({
  href,
  label,
  variant = "solid",
  withArrow = false,
}: {
  href: string;
  label: string;
  variant?: "solid" | "outline";
  withArrow?: boolean;
}) {
  const content = (
    <>
      {label}
      {withArrow ? <ArrowRight className="size-3.5 rtl:-scale-x-100" /> : null}
    </>
  );

  return (
    <Magnetic>
      {isExternalHref(href) ? (
        <ButtonLink href={href} external size="lg" variant={variant}>
          {content}
        </ButtonLink>
      ) : (
        <ButtonLink href={href} size="lg" variant={variant}>
          {content}
        </ButtonLink>
      )}
    </Magnetic>
  );
}

/**
 * @description Builds the fact list from published settings, dropping values the
 * CMS does not provide instead of inventing replacements.
 * @param settings The site settings entry, if available.
 * @param labels Localized fact labels.
 * @returns Label/value pairs ready to render.
 */
function buildFacts(
  settings: SiteSettings | null,
  labels: Dictionary["hero"]["facts"],
): HeroFact[] {
  const isAvailable = settings?.isAvailable === true;

  return [
    { label: labels.role, value: settings?.professionalTitle ?? "" },
    { label: labels.location, value: settings?.location ?? "" },
    {
      label: labels.status,
      value: isAvailable ? (settings?.availabilityMessage ?? "") : "",
    },
  ].filter((fact) => fact.value.length > 0);
}

/**
 * @description Opening section: availability, headline, introduction, calls to
 * action, portrait and the role/location/status facts.
 * @param props Hero copy, site settings and the interface locale.
 * @returns The hero section.
 */
export function Hero({
  content,
  settings,
  locale = DEFAULT_LOCALE,
}: HeroProps) {
  const facts = buildFacts(settings, getDictionary(locale).hero.facts);
  const availabilityMessage = settings?.isAvailable
    ? settings.availabilityMessage
    : "";
  const siteName = settings?.siteName ?? "";

  return (
    // Not wrapped in SectionReveal: the hero is the LCP content, so it must be
    // visible in the server HTML instead of waiting on hydration to fade in.
    <section
      id={HERO_SECTION_ID}
      className="shell hero-section"
      aria-labelledby={`${HERO_SECTION_ID}-title`}
    >
      {availabilityMessage ? (
        <p className="eyebrow section-eyebrow">
          <span aria-hidden className="hero-availability-dot" />
          {availabilityMessage}
        </p>
      ) : null}

      <div className="hero-heading-grid">
        <h1
          id={`${HERO_SECTION_ID}-title`}
          className="hero-title"
          aria-label={content.headline}
        >
          <span aria-hidden>
            <MaskReveal
              text={content.headline}
              highlightLast={HERO_HIGHLIGHT_WORDS}
            />
          </span>
        </h1>

        <div>
          {settings?.profileImage ? (
            <TiltCard className="hero-portrait-frame">
              <ContentfulImage
                src={settings.profileImage.url}
                alt={settings.profileImage.alt || siteName}
                width={settings.profileImage.width}
                height={settings.profileImage.height}
                renderedWidth={HERO_PROFILE_IMAGE.renderedWidth}
                quality={HERO_PROFILE_IMAGE.quality}
                sizes={HERO_PROFILE_IMAGE.sizes}
                className="hero-portrait"
              />
            </TiltCard>
          ) : null}
        </div>
      </div>

      <div className="hero-grid">
        <div>
          {content.introduction ? (
            <p className="section-lede hero-intro">{content.introduction}</p>
          ) : null}

          <div className="action-row hero-actions">
            {content.primaryButtonUrl ? (
              <HeroAction
                href={content.primaryButtonUrl}
                label={content.primaryButtonLabel}
                withArrow
              />
            ) : null}
            {content.secondaryButtonUrl ? (
              <HeroAction
                href={content.secondaryButtonUrl}
                label={content.secondaryButtonLabel}
                variant="outline"
              />
            ) : null}
          </div>
        </div>

        {facts.length > 0 ? (
          <dl className="hero-facts">
            {facts.map((fact) => (
              <div key={fact.label} className="hero-fact">
                <dt className="hero-fact-label">{fact.label}</dt>
                <dd className="hero-fact-value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
