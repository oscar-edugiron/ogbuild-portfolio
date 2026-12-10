"use client";

import Link from "next/link";
import { featuredProjects, primaryProject, projectPath, secondaryProjects, type Project } from "@/content/projects";
import { useLocale } from "@/i18n/LocaleProvider";
import { numberOf, pad, ProjectLinks, ProjectShot, ProjectStack } from "@/components/projects/ProjectParts";
import { Rich } from "@/components/ui/Rich";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const { t } = useLocale();

  return (
    <section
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
            <span className="text-yellow">{pad(secondaryProjects.length)}</span>
          </p>
          <ol className="mt-12 grid gap-x-10 gap-y-20 md:mt-16 md:grid-cols-2 md:gap-y-28 xl:gap-x-16">
            {secondaryProjects.map((project) => (
              <GalleryItem key={project.slug} project={project} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function PrimaryProject({ project }: { project: Project }) {
  const { t, pick } = useLocale();

  return (
    <article className="group mt-20 md:mt-28" aria-labelledby={`${project.slug}-title`}>
      <div data-reveal="up" className="meta flex flex-wrap items-center gap-3">
        <span className="sign bg-yellow px-2.5 py-1.5 text-[0.75rem] tracking-normal text-ink">{t.work.primaryTag}</span>
        <span className="text-yellow">{numberOf(project)}</span>
        <span className="text-muted">{pick(project.category)}</span>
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
        <div className="relative lg:col-span-8">
          <div data-reveal="clip">
            <div data-clip-inner>
              <Link href={projectPath(project)} tabIndex={-1} aria-hidden="true">
                <ProjectShot project={project} sizes="(min-width: 1024px) 66vw, 100vw" />
              </Link>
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

          <ProjectStack stack={project.stack} />
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function GalleryItem({ project }: { project: Project }) {
  const { t, pick } = useLocale();
  const number = numberOf(project);

  return (
    <li data-reveal="up" className="group md:[&:nth-child(even)]:mt-32">
      <article aria-labelledby={`${project.slug}-title`} className="flex flex-col">
        <div className="mb-4 flex items-end gap-4">
          <span aria-hidden="true" className="display text-[clamp(3rem,5vw,4.5rem)] leading-[0.8] text-yellow">
            {number}
          </span>
          <span className="mb-1 h-px flex-1 bg-rule transition-colors duration-500 group-hover:bg-yellow" />
          <span className="meta mb-0.5 text-muted">{t.work.kinds[project.kind]}</span>
        </div>

        <Link href={projectPath(project)} tabIndex={-1} aria-hidden="true">
          <ProjectShot project={project} sizes="(min-width: 768px) 46vw, 100vw" />
        </Link>

        <div className="mt-6 flex flex-col gap-4">
          <p className="meta text-yellow">
            <span className="sr-only">{number} · </span>
            {pick(project.category)}
          </p>
          <h3
            id={`${project.slug}-title`}
            className="display text-[clamp(2.5rem,4.4vw,4.25rem)] leading-[0.95] transition-colors duration-500 group-hover:text-yellow"
          >
            {project.title}
          </h3>
          <p className="max-w-xl leading-relaxed text-muted">{pick(project.summary)}</p>
          <ProjectStack stack={project.stack} />
          <div className="mt-2">
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    </li>
  );
}
