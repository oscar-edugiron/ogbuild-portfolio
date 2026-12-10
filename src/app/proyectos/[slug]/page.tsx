import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { MotionRoot } from "@/components/layout/MotionRoot";
import { Navbar } from "@/components/layout/Navbar";
import { SkipLink } from "@/components/layout/SkipLink";
import { ProjectCase } from "@/components/projects/ProjectCase";
import { featuredProjects, projectPath } from "@/content/projects";
import { site } from "@/content/site";

/** Only the portfolio's own projects exist as pages; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => featuredProjects.find((project) => project.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = find((await params).slug);
  if (!project) return {};
  const title = `${project.title} — ${site.brand} · ${site.name}`;
  const description = project.summary.es;
  return {
    title,
    description,
    alternates: { canonical: projectPath(project) },
    openGraph: {
      type: "article",
      url: projectPath(project),
      title,
      description,
      images: project.image ? [{ url: project.image.src, width: project.image.width, height: project.image.height }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  if (!find(slug)) notFound();

  return (
    <>
      <SkipLink />
      <Navbar home={false} />
      <MotionRoot>
        <main id="main">
          <ProjectCase slug={slug} />
        </main>
        <Footer />
      </MotionRoot>
    </>
  );
}
