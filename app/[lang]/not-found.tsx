"use client";

import { useI18n } from "@/components/i18n/i18n-provider";
import { ButtonLink } from "@/components/ui/button";
import { localizeHref } from "@/lib/i18n/config";

/**
 * @description 404 page in the active interface language. A client component
 * because not-found pages receive no route parameters; the locale comes from
 * the surrounding `[lang]` layout.
 * @returns A short explanation and links back to the homepage.
 */
export default function NotFound() {
  const { locale, dictionary } = useI18n();
  const copy = dictionary.notFound;

  return (
    <div className="shell flex min-h-[70vh] flex-col justify-center py-24">
      <p className="eyebrow section-eyebrow">
        <span className="text-accent">404</span>
        <span aria-hidden className="eyebrow-rule" />
        {copy.label}
      </p>
      <h1 className="text-display text-ink mt-6 max-w-[16ch]">
        {copy.titleLead}{" "}
        <span className="text-gradient">{copy.titleEmphasis}</span>
        {copy.titleTrailing}
      </h1>
      <p className="section-lede mt-6 max-w-md">{copy.description}</p>
      <div className="action-row mt-10">
        <ButtonLink href={localizeHref("/", locale)} size="lg">
          {copy.back}
        </ButtonLink>
        <ButtonLink
          href={localizeHref("/#contact", locale)}
          size="lg"
          variant="outline"
        >
          {copy.contact}
        </ButtonLink>
      </div>
    </div>
  );
}
