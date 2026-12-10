"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProjects, projectPath, type Project } from "@/content/projects";
import { useLocale } from "@/i18n/LocaleProvider";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

export const pad = (value: number) => String(value).padStart(2, "0");
export const numberOf = (project: Project) => pad(featuredProjects.indexOf(project) + 1);

/**
 * Project image at its own aspect ratio, always visible. Hover (on a parent `.group`)
 * only adds a slight zoom and a yellow frame; concept renders carry a discreet label.
 */
export function ProjectShot({ project, sizes, priority = false }: { project: Project; sizes: string; priority?: boolean }) {
  const { t, pick } = useLocale();
  const image = project.image;

  return (
    <div className="relative overflow-hidden border border-rule bg-ash transition-colors duration-500 group-hover:border-yellow">
      {image ? (
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={pick(image.alt)}
          sizes={sizes}
          priority={priority}
          className="block h-auto w-full transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.025]"
        />
      ) : (
        <div className="relative aspect-[16/9]">
          <ProjectVisual
            kind={project.kind}
            index={numberOf(project)}
            title={project.title}
            pendingLabel={t.work.imagePending}
            sizes={sizes}
          />
        </div>
      )}
      {image?.concept ? (
        <span className="meta absolute bottom-3 left-3 bg-ink/85 px-2 py-1 text-[0.65rem] text-ivory/80">
          {t.work.concept}
        </span>
      ) : null}
    </div>
  );
}

/** Confirmed technologies only: nothing is rendered when the list is empty. */
export function ProjectStack({ stack }: { stack: string[] }) {
  const { t } = useLocale();
  if (stack.length === 0) return null;
  return (
    <div className="meta flex flex-wrap items-center gap-2">
      <span className="sr-only">{t.work.stack}:</span>
      {stack.map((tech) => (
        <span key={tech} className="border border-rule px-2 py-1">
          {tech}
        </span>
      ))}
    </div>
  );
}

const buttonBase =
  "group/link sign inline-flex min-h-12 items-center gap-2 border-2 px-4 py-2.5 text-[0.8rem] transition-colors duration-300";
const solid = "border-yellow bg-yellow text-ink hover:bg-transparent hover:text-yellow";
const outline = "border-[color-mix(in_srgb,currentColor_40%,transparent)] hover:border-yellow hover:text-yellow";

/**
 * The three project actions, each with its own meaning:
 *  - Ver proyecto: the case study inside the portfolio (solid, arrow →)
 *  - Visitar sitio web: the public site, new tab (outline, arrow ↗)
 *  - Ver código: the GitHub repository, new tab, only when confirmed
 * Links that do not exist are not rendered at all.
 */
export function ProjectLinks({ project, showCase = true }: { project: Project; showCase?: boolean }) {
  const { t } = useLocale();
  const { live, repo } = project.links;
  const external = [
    live ? { href: live, label: t.work.view } : null,
    repo ? { href: repo, label: t.work.repo } : null,
  ].filter((item) => item !== null);

  if (!showCase && external.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {showCase ? (
        <Link href={projectPath(project)} className={`${buttonBase} ${solid}`}>
          {t.work.viewProject}
          <span className="sr-only">: {project.title}</span>
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
        </Link>
      ) : null}
      {external.map((item, index) => (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonBase} ${!showCase && index === 0 ? solid : outline}`}
        >
          {item.label}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          />
          <span className="sr-only">
            {project.title} {t.a11y.newTab}
          </span>
        </a>
      ))}
    </div>
  );
}
