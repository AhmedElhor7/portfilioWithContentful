import { cn } from "@/lib/utils";
import { RevealItem } from "@/components/motion/reveal-item";
import { SectionReveal } from "@/components/motion/section-reveal/section-reveal";
import { SectionHeading } from "@/components/portfolio/section-heading/section-heading";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PROJECTS_REVEAL_DIRECTION, PROJECTS_SECTION_ID } from "./defines";
import { ProjectCard } from "./project-card";
import type { ProjectsProps } from "./types";

/**
 * @description Selected work section. Renders nothing when the space has no
 * published projects.
 * @param props Published projects, section index, optional top spacing and the
 * interface locale.
 * @returns The revealed projects grid.
 */
export function Projects({
  projects,
  index,
  topSpacing = false,
  locale = DEFAULT_LOCALE,
}: ProjectsProps) {
  if (projects.length === 0) return null;

  const copy = getDictionary(locale).projects;

  return (
    <SectionReveal
      id={PROJECTS_SECTION_ID}
      direction={PROJECTS_REVEAL_DIRECTION}
      className={cn(
        "shell section-spacing scroll-mt-24",
        topSpacing && "section-spacing-top",
      )}
      labelledBy={`${PROJECTS_SECTION_ID}-title`}
    >
      <SectionHeading
        index={index}
        label={copy.label}
        title={copy.title}
        titleId={`${PROJECTS_SECTION_ID}-title`}
      />

      <ul className="projects-grid">
        {projects.map((project, index) => (
          <RevealItem as="li" key={project.id} index={index}>
            <ProjectCard project={project} locale={locale} />
          </RevealItem>
        ))}
      </ul>
    </SectionReveal>
  );
}
