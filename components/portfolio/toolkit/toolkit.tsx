import { RevealItem } from "@/components/motion/reveal-item";
import { SectionReveal } from "@/components/motion/section-reveal/section-reveal";
import { SectionHeading } from "@/components/portfolio/section-heading/section-heading";
import { Badge } from "@/components/ui/badge";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { TOOLKIT_REVEAL_DIRECTION, TOOLKIT_SECTION_ID } from "./defines";
import type { ToolkitProps } from "./types";

/**
 * @description Toolkit section: the technologies used by the published projects,
 * shown as a list of badges. Renders nothing when there are no projects.
 * @param props Technologies, section index and the interface locale.
 * @returns The revealed toolkit section.
 */
export function Toolkit({
  technologies,
  index,
  locale = DEFAULT_LOCALE,
}: ToolkitProps) {
  if (technologies.length === 0) return null;

  const copy = getDictionary(locale).toolkit;

  return (
    <SectionReveal
      id={TOOLKIT_SECTION_ID}
      direction={TOOLKIT_REVEAL_DIRECTION}
      className="shell section-spacing"
      labelledBy={`${TOOLKIT_SECTION_ID}-title`}
    >
      <SectionHeading
        index={index}
        label={copy.label}
        title={copy.title}
        titleId={`${TOOLKIT_SECTION_ID}-title`}
      >
        <ul className="toolkit-list">
          {technologies.map((technology, index) => (
            <RevealItem as="li" key={technology} index={index}>
              <Badge variant="default">{technology}</Badge>
            </RevealItem>
          ))}
        </ul>
      </SectionHeading>
    </SectionReveal>
  );
}
