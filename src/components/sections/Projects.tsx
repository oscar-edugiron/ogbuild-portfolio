"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, type Project } from "@/content/projects";
import { useLocale } from "@/i18n/LocaleProvider";
import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pad = (value: number) => String(value).padStart(2, "0");

export function Projects() {
  const { t } = useLocale();
  const root = useRef<HTMLElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const cursorText = useRef<HTMLSpanElement>(null);

  // Label that follows the pointer over project images (fine pointers only).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const el = cursor.current;
        if (!el) return;
        gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });

        const onMove = (event: PointerEvent) => {
          xTo(event.clientX);
          yTo(event.clientY);
        };
        const targets = gsap.utils.toArray<HTMLElement>("[data-cursor]", root.current);
        const onEnter = (event: PointerEvent) => {
          const target = event.currentTarget as HTMLElement;
          if (cursorText.current) cursorText.current.textContent = target.dataset.cursor ?? "";
          gsap.to(el, { scale: 1, duration: 0.5, ease: "expo.out" });
        };
        const onLeave = () => gsap.to(el, { scale: 0, duration: 0.4, ease: "expo.out" });

        window.addEventListener("pointermove", onMove);
        targets.forEach((target) => {
          target.addEventListener("pointerenter", onEnter);
          target.addEventListener("pointerleave", onLeave);
        });
        return () => {
          window.removeEventListener("pointermove", onMove);
          targets.forEach((target) => {
            target.removeEventListener("pointerenter", onEnter);
            target.removeEventListener("pointerleave", onLeave);
          });
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="shell py-28 md:py-40">
      <SectionHeading
        id="work-title"
        index="01"
        label={t.work.label}
        title={t.work.title}
        aside={
          <>
            <p>{t.work.intro}</p>
            <p className="meta mt-4 text-faint">
              {pad(featuredProjects.length)} {t.work.count}
            </p>
          </>
        }
      />

      <ol className="mt-20 space-y-28 md:mt-32 md:space-y-44">
        {featuredProjects.map((project, index) => (
          <ProjectItem key={project.slug} project={project} index={index} total={featuredProjects.length} />
        ))}
      </ol>

      <div
        ref={cursor}
        aria-hidden="true"
        className="meta pointer-events-none fixed left-0 top-0 z-40 hidden h-10 items-center justify-center whitespace-nowrap bg-lime px-4 text-lime-ink [@media(hover:hover)_and_(pointer:fine)]:flex"
        style={{ transform: "scale(0)" }}
      >
        <span ref={cursorText} />
      </div>
    </section>
  );
}

function ProjectItem({ project, index, total }: { project: Project; index: number; total: number }) {
  const { t, pick } = useLocale();
  const reversed = index % 2 === 1;
  const number = pad(index + 1);
  const live = project.links.live;

  const visual = (
    <div data-reveal="clip" className="relative aspect-[16/10] overflow-hidden bg-surface">
      <div data-clip-inner className="absolute inset-0">
        <ProjectVisual
          kind={project.kind}
          index={number}
          pendingLabel={t.work.imagePending}
          image={project.image ? { src: project.image.src, alt: pick(project.image.alt) } : undefined}
        />
      </div>
    </div>
  );

  return (
    <li className="group grid gap-8 md:grid-cols-12 md:gap-x-6">
      <div
        className={`md:col-span-8 ${reversed ? "md:col-start-5 md:row-start-1" : ""}`}
        data-cursor={live ? t.work.view : t.work.soon}
      >
        {live ? (
          <a href={live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} — ${t.work.view} ${t.a11y.newTab}`}>
            {visual}
          </a>
        ) : (
          visual
        )}
      </div>

      <div
        className={`flex flex-col justify-between gap-10 md:col-span-4 md:row-start-1 ${
          reversed ? "md:col-start-1" : "md:col-start-9"
        }`}
      >
        <div data-reveal="up" className="meta flex items-center justify-between border-t border-line pt-4 text-muted">
          <span>
            <span className="text-lime">{number}</span>
            <span className="text-faint"> / {pad(total)}</span>
          </span>
          <span>
            {t.work.kinds[project.kind]}
            {project.year ? ` — ${project.year}` : ""}
          </span>
        </div>

        <div>
          <h3 data-reveal="lines" className="display text-[clamp(2.75rem,5vw,5.5rem)] leading-[0.88]">
            <span className="line-mask">
              <span data-line className="block transition-colors duration-500 group-hover:text-lime">
                {project.title}
              </span>
            </span>
          </h3>
          <div data-reveal="up">
            <p className="meta mt-5 text-muted">{pick(project.category)}</p>
            <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-muted">{pick(project.summary)}</p>

            {project.stack.length > 0 ? (
              <ul className="meta mt-6 flex flex-wrap gap-x-4 gap-y-1 text-ink" aria-label="Stack">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            ) : null}

            <div className="meta mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4">
              {live ? (
                <a href={live} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-1.5 text-ink">
                  <span className="link-draw">{t.work.view}</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </a>
              ) : (
                <span className="text-faint">{t.work.linkPending}</span>
              )}
              {project.links.repo ? (
                <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-1.5 text-muted hover:text-ink">
                  <span className="link-draw">{t.work.repo}</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
