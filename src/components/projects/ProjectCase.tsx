"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Note } from "@/components/ui/Note";
import { featuredProjects, projectPath, type Project } from "@/content/projects";
import { useLocale } from "@/i18n/LocaleProvider";
import { numberOf, pad, ProjectLinks, ProjectShot, ProjectStack } from "./ProjectParts";
import { ProjectVideo } from "./ProjectVideo";

/** Case study of one project: a stop on the Ruta 504. */
export function ProjectCase({ slug }: { slug: string }) {
  const { t, pick } = useLocale();
  const index = featuredProjects.findIndex((item) => item.slug === slug);
  const project = featuredProjects[index];
  const total = featuredProjects.length;
  const next = featuredProjects[(index + 1) % total];
  const prev = featuredProjects[(index - 1 + total) % total];
  const number = numberOf(project);
  const highlights = pick(project.highlights);
  const live = project.links.live;

  // Every stop opens at its top, whichever page or scroll position the visitor came from.
  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [slug]);

  return (
    <>
      {/* Header: stop number, title, summary and actions */}
      <section id="top" data-theme="dark" aria-labelledby="project-title" className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
        <div className="shell">
          <Link href="/#work" className="group meta inline-flex items-center gap-2 text-muted transition-colors hover:text-yellow">
            <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            {t.project.back}
          </Link>

          <div data-reveal="up" className="meta mt-10 flex flex-wrap items-center gap-3">
            <span className="sign bg-yellow px-2.5 py-1.5 text-[0.75rem] tracking-normal text-ink">P{number}</span>
            <span>
              {t.project.stop} {number} <span className="text-muted">{t.project.of} {pad(total)}</span>
            </span>
            <span className="h-px min-w-12 flex-1 bg-rule" />
            <span className="text-yellow">{pick(project.category)}</span>
          </div>

          <h1 id="project-title" data-reveal="lines" className="display mt-8 text-[clamp(3.75rem,12vw,12.5rem)] leading-[0.86]">
            <span className="line-mask">
              <span data-line className="block">
                {project.title}
              </span>
            </span>
          </h1>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-x-8">
            <p data-reveal="up" className="max-w-2xl text-xl leading-relaxed text-ivory/90 md:text-2xl lg:col-span-8">
              {pick(project.summary)}
            </p>
            <div data-reveal="up" className="lg:col-span-4 lg:justify-self-end">
              <ProjectLinks project={project} showCase={false} />
            </div>
          </div>
        </div>
      </section>

      {/* The image, at its own proportions */}
      <section data-theme="dark" aria-label={project.image ? pick(project.image.alt) : project.title} className="pb-20 md:pb-28">
        <div className="shell">
          <div className="relative">
            <div data-reveal="clip">
              <div data-clip-inner>
                <ProjectShot project={project} sizes="(min-width: 1680px) 1600px, 100vw" priority />
              </div>
            </div>
            <span aria-hidden="true" className="stripes absolute -bottom-3 right-8 h-3 w-1/4" />
          </div>
        </div>
      </section>

      {/* Features as stops along a route, and the project sheet */}
      <section data-theme="light" aria-labelledby="features-title" className="paper-grid py-24 md:py-32">
        <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <h2 id="features-title" data-reveal="up" className="display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.9]">
              {t.project.features}
            </h2>
            <ol data-reveal="stagger" className="relative mt-10 border-l-2 border-ink pl-8">
              {highlights.map((item, i) => (
                <li key={item} className="relative py-3">
                  <span aria-hidden="true" className="absolute -left-[2.45rem] top-1/2 size-4 -translate-y-1/2 border-2 border-ink bg-ivory" />
                  <span className="flex items-baseline gap-4">
                    <span className="meta text-muted">{pad(i + 1)}</span>
                    <span className="sign text-[clamp(1rem,1.6vw,1.25rem)]">{item}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9" aria-labelledby="sheet-title">
            <h2 id="sheet-title" data-reveal="up" className="meta">
              {t.project.sheet}
            </h2>
            <dl data-reveal="up" className="mt-4 border-t-2 border-ink">
              <SheetRow label={t.project.type}>{t.work.kinds[project.kind]}</SheetRow>
              <SheetRow label={t.project.category}>{pick(project.category)}</SheetRow>
              {project.stack.length > 0 ? (
                <SheetRow label={t.project.stack}>
                  <ProjectStack stack={project.stack} />
                </SheetRow>
              ) : null}
              {live ? (
                <SheetRow label={t.project.site}>
                  <a href={live} target="_blank" rel="noopener noreferrer" className="link-draw normal-case [overflow-wrap:anywhere]">
                    {live.replace(/^https?:\/\//, "").replace(/\/index\.html$|\/$/, "")}
                    <span className="sr-only"> {t.a11y.newTab}</span>
                  </a>
                </SheetRow>
              ) : null}
              {project.image?.concept ? <SheetRow label={t.project.image}>{t.work.concept}</SheetRow> : null}
            </dl>
          </aside>
        </div>
      </section>

      {/* Demo video, when the project has one */}
      {project.video && project.image ? (
        <section data-theme="dark" aria-labelledby="video-title" className="night-grid py-24 md:py-32">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="video-title" data-reveal="up" className="display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.9]">
                {t.project.video}
              </h2>
              <Note arrow="down-left" arrowPosition="after" className="hidden text-3xl text-yellow md:inline-flex" arrowClassName="w-16 translate-y-5">
                {t.project.videoNote}
              </Note>
            </div>
            <div data-reveal="up" className="mt-10 md:mt-14">
              <ProjectVideo video={project.video} poster={project.image} title={project.title} number={number} />
            </div>
            {live ? (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="group sign mt-10 inline-flex min-h-14 items-center gap-4 bg-yellow px-6 py-3 text-[0.8rem] text-ink transition-colors duration-500 hover:bg-ivory"
              >
                {t.work.view} {live.replace(/^https?:\/\//, "").replace(/\/index\.html$|\/$/, "")}
                <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="sr-only">{t.a11y.newTab}</span>
              </a>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Route navigation */}
      <nav data-theme="yellow" aria-label={t.a11y.route} className="halftone bg-yellow py-16 text-ink md:py-24">
        <div className="shell grid gap-10 md:grid-cols-12 md:items-end md:gap-x-8">
          <StopLink project={prev} label={t.project.prev} direction="prev" className="md:col-span-4" />
          <StopLink project={next} label={t.project.next} direction="next" className="md:col-span-8 md:text-right" />
        </div>
      </nav>
    </>
  );
}

function SheetRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-rule py-3.5">
      <dt className="meta text-muted">{label}</dt>
      <dd className="sign text-[0.95rem]">{children}</dd>
    </div>
  );
}

function StopLink({
  project,
  label,
  direction,
  className = "",
}: {
  project: Project;
  label: string;
  direction: "prev" | "next";
  className?: string;
}) {
  const Arrow = direction === "next" ? ArrowRight : ArrowLeft;
  const big = direction === "next";
  return (
    <Link href={projectPath(project)} className={`group block ${className}`}>
      <span className={`meta flex items-center gap-2 ${big ? "md:justify-end" : ""}`}>
        {direction === "prev" ? <Arrow aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-1" /> : null}
        {label} · {numberOf(project)}
        {direction === "next" ? <Arrow aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /> : null}
      </span>
      <span
        className={`display mt-3 block leading-[0.9] transition-transform duration-500 ease-[var(--ease-expo)] ${
          big ? "text-[clamp(3rem,8vw,8rem)] group-hover:-translate-x-3" : "text-[clamp(2rem,4vw,3.5rem)] group-hover:translate-x-2"
        }`}
      >
        {project.title}
      </span>
    </Link>
  );
}
