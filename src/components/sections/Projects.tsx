"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, primaryProject, secondaryProjects, type Project } from "@/content/projects";
import { useLocale } from "@/i18n/LocaleProvider";
import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Rich } from "@/components/ui/Rich";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pad = (value: number) => String(value).padStart(2, "0");
const numberOf = (project: Project) => pad(featuredProjects.indexOf(project) + 1);

export function Projects() {
  const { t } = useLocale();
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  // Floating preview that follows the pointer over the project list (fine pointers only).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const box = preview.current;
        if (!box) return;
        const frames = gsap.utils.toArray<HTMLElement>("[data-preview]", box);
        gsap.set(box, { xPercent: -50, yPercent: -50, scale: 0, rotate: -6 });
        const xTo = gsap.quickTo(box, "x", { duration: 0.7, ease: "power3" });
        const yTo = gsap.quickTo(box, "y", { duration: 0.7, ease: "power3" });

        const onMove = (event: PointerEvent) => {
          xTo(event.clientX);
          yTo(event.clientY);
        };
        const rows = gsap.utils.toArray<HTMLElement>("[data-row]", root.current);
        const enter = (index: number) => () => {
          frames.forEach((frame, i) => gsap.to(frame, { autoAlpha: i === index ? 1 : 0, duration: 0.3 }));
          gsap.to(box, { scale: 1, rotate: index % 2 ? 4 : -4, duration: 0.6, ease: "expo.out" });
        };
        const leave = () => gsap.to(box, { scale: 0, duration: 0.45, ease: "expo.out" });
        const handlers = rows.map((_, index) => enter(index));

        window.addEventListener("pointermove", onMove);
        rows.forEach((row, index) => {
          row.addEventListener("pointerenter", handlers[index]);
          row.addEventListener("pointerleave", leave);
        });
        return () => {
          window.removeEventListener("pointermove", onMove);
          rows.forEach((row, index) => {
            row.removeEventListener("pointerenter", handlers[index]);
            row.removeEventListener("pointerleave", leave);
          });
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="work"
      data-theme="dark"
      data-stop="work"
      aria-labelledby="work-title"
      className="relative overflow-hidden py-28 md:py-40"
    >
      <div className="shell">
        <SectionHeading
          id="work-title"
          index="01"
          label={t.work.label}
          title={t.work.title}
          aside={
            <>
              <p>{t.work.intro}</p>
              <p className="meta mt-4 text-yellow">
                {pad(featuredProjects.length)} / {t.work.label}
              </p>
            </>
          }
        />

        <PrimaryProject project={primaryProject} />

        <div className="mt-28 md:mt-40">
          <p data-reveal="up" className="meta flex items-center gap-3 text-muted">
            {t.work.more}
            <span className="h-px flex-1 bg-rule" />
          </p>
          <ol className="mt-6 border-b border-rule">
            {secondaryProjects.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </ol>
        </div>
      </div>

      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[16/10] w-[30rem] overflow-hidden border-4 border-yellow bg-ash [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{ transform: "scale(0)" }}
      >
        {secondaryProjects.map((project) => (
          <div key={project.slug} data-preview className="invisible absolute inset-0 opacity-0">
            <ProjectVisual
              kind={project.kind}
              index={numberOf(project)}
              title={project.title}
              pendingLabel={t.work.imagePending}
              sizes="30rem"
              image={project.image ? { src: project.image.src, alt: "" } : undefined}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function PrimaryProject({ project }: { project: Project }) {
  const { t, pick } = useLocale();
  const live = project.links.live;

  return (
    <article className="mt-20 md:mt-28" aria-labelledby={`${project.slug}-title`}>
      <div data-reveal="up" className="meta flex flex-wrap items-center gap-3">
        <span className="sign bg-yellow px-2.5 py-1.5 text-[0.75rem] tracking-normal text-ink">{t.work.primaryTag}</span>
        <span className="text-yellow">{numberOf(project)}</span>
        <span className="text-muted">{t.work.kinds[project.kind]}</span>
        {project.client ? (
          <span className="text-muted">
            · {t.work.client}: <span className="text-ivory">{project.client}</span>
          </span>
        ) : null}
      </div>

      <h3
        id={`${project.slug}-title`}
        data-reveal="lines"
        className="display mt-6 text-[clamp(4.5rem,15vw,15rem)] leading-[0.8]"
      >
        <span className="line-mask">
          <span data-line className="block">
            <Rich text={project.title.replace(/(\S+)$/, "*$1*")} />
          </span>
        </span>
      </h3>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="group relative lg:col-span-8">
          <div data-reveal="clip" className="relative aspect-[16/10] overflow-hidden">
            <div data-clip-inner className="absolute inset-0">
              <ProjectVisual
                kind={project.kind}
                index={numberOf(project)}
                title={project.title}
                pendingLabel={t.work.imagePending}
                image={project.image ? { src: project.image.src, alt: pick(project.image.alt) } : undefined}
              />
            </div>
          </div>
          <span aria-hidden="true" className="stripes absolute -bottom-3 left-6 h-3 w-1/3" />
        </div>

        <div className="flex flex-col gap-8 lg:col-span-4">
          <p data-reveal="up" className="text-lg leading-relaxed text-ivory/90">
            {pick(project.summary)}
          </p>

          <div data-reveal="up">
            <p className="meta text-muted">{t.work.features}</p>
            <ol className="mt-3 border-t border-rule">
              {pick(project.highlights).map((item, index) => (
                <li key={item} className="flex items-baseline gap-4 border-b border-rule py-2.5">
                  <span className="meta text-yellow">{pad(index + 1)}</span>
                  <span className="sign text-[0.95rem]">{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div data-reveal="up" className="meta flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="text-muted">{t.work.stack}:</span>
            {project.stack.length > 0 ? (
              project.stack.map((tech) => <span key={tech}>{tech}</span>)
            ) : (
              <span className="text-muted">{t.work.stackPending}</span>
            )}
          </div>

          {live ? (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="group sign inline-flex items-center gap-2 self-start text-yellow"
            >
              <span className="link-draw">{t.work.view}</span>
              <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          ) : (
            <span className="meta text-muted">{t.work.linkPending}</span>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const { t, pick } = useLocale();
  const live = project.links.live;
  const number = numberOf(project);

  const title = (
    <span className="display block text-[clamp(3rem,7.5vw,7.5rem)] leading-[0.98] transition-[color,transform] duration-500 ease-[var(--ease-expo)] group-hover:translate-x-4 group-hover:text-yellow">
      {project.title}
    </span>
  );

  return (
    <li data-row data-reveal="up" className="group relative border-t border-rule py-8 md:py-10">
      <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <p className="meta flex items-center gap-3">
            <span className="text-yellow">{number}</span>
            <span className="text-muted">{t.work.kinds[project.kind]}</span>
          </p>
          <h3 className="mt-3">
            {live ? (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-3 after:absolute after:inset-0 after:content-['']"
              >
                {title}
                <ArrowUpRight className="mt-2 size-8 shrink-0 text-yellow md:size-12" aria-hidden="true" />
                <span className="sr-only">{t.a11y.newTab}</span>
              </a>
            ) : (
              title
            )}
          </h3>
        </div>

        <div className="lg:col-span-5">
          <p className="meta text-yellow">{pick(project.category)}</p>
          <p className="mt-3 max-w-lg leading-relaxed text-muted">{pick(project.summary)}</p>
          <p className="meta mt-4 flex flex-wrap gap-x-4 gap-y-1">
            {project.stack.length > 0 ? (
              project.stack.map((tech) => <span key={tech}>{tech}</span>)
            ) : (
              <span className="text-muted">{t.work.stackPending}</span>
            )}
          </p>
          {live ? (
            <p className="meta mt-4 text-yellow">
              {t.work.view} — {live.replace(/^https?:\/\/|\/$/g, "")}
            </p>
          ) : null}
        </div>
      </div>

      {/* Inline image for touch screens, where the floating preview is not available. */}
      <div className="relative mt-8 aspect-[16/10] overflow-hidden [@media(hover:hover)_and_(pointer:fine)]:hidden">
        <ProjectVisual
          kind={project.kind}
          index={number}
          title={project.title}
          pendingLabel={t.work.imagePending}
          image={project.image ? { src: project.image.src, alt: pick(project.image.alt) } : undefined}
        />
      </div>
    </li>
  );
}
