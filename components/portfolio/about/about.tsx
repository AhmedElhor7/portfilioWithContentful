import { SectionReveal } from "@/components/motion/section-reveal/section-reveal";
import { SectionHeading } from "@/components/portfolio/section-heading/section-heading";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { ABOUT_REVEAL_DIRECTION, ABOUT_SECTION_ID } from "./defines";
import type { AboutProps } from "./types";

/**
 * @description About section. Renders whatever heading and description are on
 * the entry; the caller only renders this component when `hasAboutContent`
 * (`lib/portfolio.ts`) says the entry has one of those values, so visitors never
 * see an empty, numbered section.
 * @param props Published entry, section index and the interface locale.
 * @returns The revealed about section
 */
export function About({ section, index, locale = DEFAULT_LOCALE }: AboutProps) {
  const titleId = section.heading ? `${ABOUT_SECTION_ID}-title` : undefined;

  return (
    <SectionReveal
      id={ABOUT_SECTION_ID}
      direction={ABOUT_REVEAL_DIRECTION}
      className="shell section-spacing"
      labelledBy={titleId}
    >
      <SectionHeading
        index={index}
        label={getDictionary(locale).about.label}
        title={section.heading || undefined}
        titleId={titleId}
        description={section.description || undefined}
      />
    </SectionReveal>
  );
}
