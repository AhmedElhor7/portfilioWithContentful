import { ArrowUpRight } from "lucide-react";
import { Spotlight } from "@/components/motion/spotlight";
import { TiltCard } from "@/components/motion/tilt-card";
import { Badge } from "@/components/ui/badge";
import { ContentfulImage } from "@/components/ui/contentful-image";
import { DEFAULT_LOCALE, formatMessage } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { cn } from "@/lib/utils";
import { PROJECT_CARD_IMAGE } from "./defines";
import type { ProjectCardProps, ProjectLink } from "./types";

/**
 * @description Renders one published project: cover (or a typographic fallback),
 * summary, technologies and the links that actually exist in Contentful.
 * @param props The project to render, optional wrapper classes and the interface locale.
 * @returns A project card article.
 */
export function ProjectCard({
  project,
  className,
  locale = DEFAULT_LOCALE,
}: ProjectCardProps) {
  const copy = getDictionary(locale).projects;
  const candidates: Array<ProjectLink | null> = [
    project.demoUrl ? { label: copy.demo, href: project.demoUrl } : null,
    project.repositoryUrl
      ? { label: copy.repository, href: project.repositoryUrl }
      : null,
  ];

  const links = candidates.filter((link): link is ProjectLink => link !== null);

  return (
    <TiltCard className="project-card-tilt">
      <Spotlight as="article" className={cn("project-card", className)}>
        <div className="project-card-media">
          {project.coverImage ? (
            <ContentfulImage
              src={project.coverImage.url}
              alt={project.coverImage.alt}
              width={project.coverImage.width}
              height={project.coverImage.height}
              renderedWidth={PROJECT_CARD_IMAGE.renderedWidth}
              quality={PROJECT_CARD_IMAGE.quality}
              sizes={PROJECT_CARD_IMAGE.sizes}
              className="project-card-image"
            />
          ) : (
            <div aria-hidden className="project-card-media-fallback">
              <span className="project-card-initial">
                {project.name.charAt(0)}
              </span>
            </div>
          )}

          {project.featured ? (
            <span className="project-card-featured">
              <Badge variant="solid" size="sm">
                {copy.featured}
              </Badge>
            </span>
          ) : null}

          <div className="project-card-fade" />
        </div>

        <div className="project-card-body">
          <h3 className="project-card-title">{project.name}</h3>

          {project.description ? (
            <p className="project-card-description">{project.description}</p>
          ) : null}

          {project.technologies.length > 0 ? (
            <ul className="project-card-techs">
              {project.technologies.map((technology) => (
                <li key={technology}>
                  <Badge variant="outline" size="sm">
                    {technology}
                  </Badge>
                </li>
              ))}
            </ul>
          ) : null}

          {links.length > 0 ? (
            <div className="project-card-footer">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={formatMessage(copy.linkLabel, {
                    label: link.label,
                    project: project.name,
                  })}
                  className="project-card-link"
                >
                  {link.label}
                  <ArrowUpRight
                    aria-hidden
                    className="project-card-link-icon"
                  />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </Spotlight>
    </TiltCard>
  );
}
