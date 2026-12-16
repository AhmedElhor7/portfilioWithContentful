import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { DEFAULT_LOCALE, localizeHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { FOOTER_CONTACT_HREF } from "./defines";
import type { FooterSocial, SiteFooterProps } from "./types";

/**
 * @description Site footer: closing statement, in-page contact link, the social
 * links that are configured, and the copyright line.
 * @param props Site name, optional contact details and the interface locale.
 * @returns The footer landmark.
 */
export function SiteFooter({
  siteName = "",
  contactEmail = "",
  gitHubUrl = null,
  linkedInUrl = null,
  locale = DEFAULT_LOCALE,
}: SiteFooterProps) {
  const dictionary = getDictionary(locale);
  const copy = dictionary.footer;
  const year = new Date().getFullYear();

  const candidates: Array<FooterSocial | null> = [
    gitHubUrl
      ? { label: copy.social.gitHub, href: gitHubUrl, external: true }
      : null,
    linkedInUrl
      ? { label: copy.social.linkedIn, href: linkedInUrl, external: true }
      : null,
    contactEmail
      ? {
          label: copy.social.email,
          href: `mailto:${contactEmail}`,
          external: false,
        }
      : null,
  ];

  const socials = candidates.filter(
    (social): social is FooterSocial => social !== null,
  );

  return (
    <footer className="glass border-border relative mt-auto border-t before:pointer-events-none before:absolute before:inset-x-0 before:-top-px before:h-px before:bg-[image:var(--gradient-neon)] before:opacity-60">
      <div className="shell py-14">
        <div className="grid gap-10 sm:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="font-display max-w-sm text-[1.75rem] leading-[1.15] tracking-[-0.025em] text-balance">
              {copy.statementLead}{" "}
              <span className="text-gradient">{copy.statementEmphasis}</span>
              {copy.statementTrailing}
            </p>
            <Link
              href={localizeHref(FOOTER_CONTACT_HREF, locale)}
              className="link-underline text-ink hover:text-accent mt-5 inline-flex items-center gap-1.5 font-mono text-[0.75rem] tracking-[0.12em] uppercase"
            >
              {copy.cta}
              <ArrowUpRight aria-hidden className="size-3.5 rtl:-scale-x-100" />
            </Link>
          </div>

          {socials.length > 0 ? (
            <div>
              <p className="eyebrow">{copy.socialHeading}</p>
              <ul className="mt-4 space-y-2.5">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noreferrer noopener" : undefined}
                      className="link-underline text-ink-soft hover:text-accent font-mono text-[0.8125rem] tracking-[0.06em] transition-colors"
                    >
                      {social.label}
                      {social.external ? (
                        <span className="sr-only">
                          {" "}
                          {dictionary.layout.opensInNewTab}
                        </span>
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <Separator className="my-10" />

        <div className="text-muted-foreground flex flex-col gap-2 font-mono text-[0.6875rem] tracking-[0.1em] uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteName}
          </p>
          <p>{copy.credit}</p>
        </div>
      </div>
    </footer>
  );
}
