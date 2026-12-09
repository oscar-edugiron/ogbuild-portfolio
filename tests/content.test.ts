import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { featuredProjects, projects } from "@/content/projects";
import { processSteps, services } from "@/content/services";
import { skillGroups } from "@/content/skills";
import { site } from "@/content/site";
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

  it("include the four initial projects as featured", () => {
    expect(featuredProjects.map((project) => project.title)).toEqual([
      "Alma de Roseth",
      "LLC Academy",
      "Alma de Roseth App",
      "La LUPE",
    ]);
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
