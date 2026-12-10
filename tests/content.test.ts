import { describe, expect, it } from "vitest";
import { defaultLocale, locales } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { featuredProjects, primaryProject, projectPath, projects, secondaryProjects } from "@/content/projects";
import { processSteps, services } from "@/content/services";
import { skillGroups } from "@/content/skills";
import { cv, site } from "@/content/site";
import { certificates } from "@/content/certificates";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { parseRich, stripRich } from "@/lib/rich";

/** Returns the dotted path of every leaf in an object. */
function leafPaths(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [prefix];
  if (Array.isArray(value)) return [`${prefix}[${value.length}]`];
  return Object.entries(value).flatMap(([key, child]) => leafPaths(child, prefix ? `${prefix}.${key}` : key));
}

function expectLocalized(value: Record<string, unknown>, where: string) {
  for (const locale of locales) {
    const entry = value[locale];
    const filled = Array.isArray(entry) ? entry.length > 0 && entry.every(Boolean) : Boolean(entry);
    expect(filled, `${where} is missing "${locale}"`).toBe(true);
  }
}

describe("dictionaries", () => {
  it("define exactly the same keys (and list lengths) in every language", () => {
    const reference = leafPaths(dictionaries.es).sort();
    for (const locale of locales) {
      expect(leafPaths(dictionaries[locale]).sort()).toEqual(reference);
    }
  });

  it("have no empty strings", () => {
    for (const locale of locales) {
      const json = JSON.stringify(dictionaries[locale]);
      expect(json.includes('""'), `${locale} has an empty string`).toBe(false);
    }
  });

  it("use balanced emphasis markers", () => {
    for (const locale of locales) {
      const json = JSON.stringify(dictionaries[locale]);
      for (const text of json.match(/"[^"]*\*[^"]*"/g) ?? []) {
        expect((text.match(/\*/g) ?? []).length % 2, `${locale}: ${text}`).toBe(0);
      }
    }
  });
});

describe("projects", () => {
  it("have unique kebab-case slugs", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it("are translated into every language", () => {
    for (const project of projects) {
      expectLocalized(project.category, `${project.slug}.category`);
      expectLocalized(project.summary, `${project.slug}.summary`);
      if (project.image) expectLocalized(project.image.alt, `${project.slug}.image.alt`);
    }
  });

  it("only use local images or absolute URLs", () => {
    for (const project of projects) {
      if (project.image) expect(project.image.src).toMatch(/^(\/|https:\/\/)/);
      for (const link of Object.values(project.links)) expect(link).toMatch(/^https?:\/\//);
    }
  });

  it("include the real projects in order, with Tesorería IHER as the main one", () => {
    expect(featuredProjects.map((project) => project.title)).toEqual([
      "Tesorería IHER",
      "Digitalizar SAR",
      "Alma de Roseth Web",
      "Alma de Roseth App",
      "Bodega Pro",
      "Renta Car",
      "Language Learning Center",
    ]);
    expect(primaryProject.slug).toBe("tesoreria-iher");
    expect(projects.filter((project) => project.primary)).toHaveLength(1);
    expect(secondaryProjects).not.toContain(primaryProject);
  });

  it("only link the public sites that are confirmed", () => {
    const live = Object.fromEntries(projects.filter((p) => p.links.live).map((p) => [p.slug, p.links.live]));
    expect(live).toEqual({
      "alma-de-roseth-web": "https://almaderoseth.com",
      "language-learning-center": "https://oscar-edugiron.github.io/Pagina_LLC/index.html",
    });
    expect(projects.filter((p) => p.links.repo)).toHaveLength(0);
  });

  it("give every project its own case-study route", () => {
    expect(new Set(featuredProjects.map(projectPath)).size).toBe(featuredProjects.length);
    expect(projectPath(primaryProject)).toBe("/proyectos/tesoreria-iher");
  });

  it("list highlights in every language with the same count", () => {
    for (const project of projects) {
      expectLocalized(project.highlights, `${project.slug}.highlights`);
      expect(project.highlights.en).toHaveLength(project.highlights.es.length);
    }
  });
});

describe("services, process and skills", () => {
  it("are translated into every language", () => {
    for (const service of services) {
      expectLocalized(service.title, `${service.id}.title`);
      expectLocalized(service.description, `${service.id}.description`);
      expectLocalized(service.deliverables, `${service.id}.deliverables`);
    }
    processSteps.forEach((step, index) => {
      expectLocalized(step.title, `process[${index}].title`);
      expectLocalized(step.description, `process[${index}].description`);
    });
    for (const group of skillGroups) {
      expectLocalized(group.label, `${group.id}.label`);
      expect(group.items.length).toBeGreaterThan(0);
    }
  });
});

describe("site", () => {
  it("has a valid email shape and URL", () => {
    expect(site.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(() => new URL(site.url)).not.toThrow();
  });

  it("has real contact links, with no placeholders", () => {
    expect(site.phoneE164).toMatch(/^504\d{8}$/);
    expect(site.socials.map((social) => social.id)).toEqual(["github", "linkedin", "instagram"]);
    for (const social of site.socials) expect(social.href).toMatch(/^https:\/\/(www\.)?(github|linkedin|instagram)\.com\//);
    expect(JSON.stringify(site)).not.toMatch(/tucorreo|ejemplo|@usuario|"#"/);
  });

  it("spells the name without an accent on Oscar", () => {
    expect(site.name).toBe("Oscar Girón");
    expect(site.firstName).toBe("Oscar");
  });

  it("translates every interest", () => {
    for (const interest of site.interests) {
      expectLocalized(interest.label, `interest.${interest.id}.label`);
      expectLocalized(interest.note, `interest.${interest.id}.note`);
    }
  });
});

describe("default language", () => {
  it("is Spanish and has no leftover accented Óscar", () => {
    expect(defaultLocale).toBe("es");
    for (const locale of locales) expect(JSON.stringify(dictionaries[locale])).not.toContain("Óscar");
  });
});

describe("parseRich", () => {
  it("splits emphasis segments", () => {
    expect(parseRich("Hola *mundo* bonito")).toEqual([
      { text: "Hola ", emphasis: false },
      { text: "mundo", emphasis: true },
      { text: " bonito", emphasis: false },
    ]);
  });

  it("handles text that starts with emphasis", () => {
    expect(parseRich("*seleccionado*")).toEqual([{ text: "seleccionado", emphasis: true }]);
  });

  it("strips markers for plain text", () => {
    expect(stripRich("Código con *criterio*")).toBe("Código con criterio");
  });
});

describe("public files", () => {
  const exists = (src: string) => existsSync(join(process.cwd(), "public", src));

  it("ship every certificate and its preview", () => {
    for (const c of certificates) {
      expect(exists(c.file), c.file).toBe(true);
      expect(exists(c.preview.src), c.preview.src).toBe(true);
    }
  });

  it("ship every demo video source, with a cover image", () => {
    for (const project of projects.filter((p) => p.video)) {
      expect(project.image, project.slug).toBeDefined();
      for (const source of project.video!.sources) expect(exists(source.src), source.src).toBe(true);
    }
  });

  it("ship the downloadable CV", () => {
    expect(exists(cv.href)).toBe(true);
  });

  it("ship a photo for every interest ticket", () => {
    for (const interest of site.interests) expect(exists(interest.photo.src), interest.photo.src).toBe(true);
  });
});
