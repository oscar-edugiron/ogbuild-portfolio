"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { certificates, type Certificate } from "@/content/certificates";
import { useLocale } from "@/i18n/LocaleProvider";
import { Note } from "@/components/ui/Note";

const tilts = ["-rotate-1", "rotate-1", "-rotate-[0.5deg]", "rotate-[0.6deg]", "-rotate-1"];

/** Certificates as Ruta 504 passes: the certificate on top, issuer and date on the stub. */
export function Certificates() {
  const { t } = useLocale();

  return (
    <section className="shell mt-28 md:mt-36" aria-labelledby="certificates-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 id="certificates-title" data-reveal="up" className="display text-[clamp(2.5rem,5vw,4.5rem)] leading-none">
          {t.skills.certificates}
          <span className="meta ml-4 align-middle text-yellow">{String(certificates.length).padStart(2, "0")}</span>
        </h3>
        <Note arrow="down-left" arrowPosition="after" className="text-3xl text-yellow" arrowClassName="w-16 translate-y-4">
          {t.skills.certificatesNote}
        </Note>
      </div>

      <ul data-reveal="stagger" className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {certificates.map((certificate, index) => (
          <CertificatePass key={certificate.id} certificate={certificate} index={index} />
        ))}
      </ul>
    </section>
  );
}

function CertificatePass({ certificate, index }: { certificate: Certificate; index: number }) {
  const { t, pick, locale } = useLocale();
  const number = String(index + 1).padStart(3, "0");
  const title = pick(certificate.title);
  const date = certificate.date
    ? new Intl.DateTimeFormat(locale === "es" ? "es-HN" : "en-US", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(
        new Date(certificate.date),
      ).replace(/ de /g, " ").replace(".", "")
    : null;

  return (
    <li
      className={`group relative flex flex-col bg-ivory p-3 text-ink ring-2 ring-ink transition-[rotate,translate] duration-700 ease-[var(--ease-expo)] motion-safe:hover:-translate-y-1.5 motion-safe:hover:rotate-0 ${tilts[index % tilts.length]}`}
    >
      <div className="meta flex items-center gap-3 pb-3 text-[0.68rem]">
        <span className="bg-ink px-1.5 py-0.5 text-yellow">Nº {number}</span>
        <span aria-hidden="true" className="h-px flex-1 border-t-2 border-dashed border-current opacity-30" />
        <span>OG·504</span>
      </div>

      <div className="relative overflow-hidden bg-white ring-1 ring-ink/15">
        <Image
          src={certificate.preview.src}
          alt={`${t.skills.certificates}: ${title} — ${certificate.issuer}`}
          width={certificate.preview.width}
          height={certificate.preview.height}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="aspect-[4/3] h-auto w-full object-contain transition-transform duration-[1200ms] ease-[var(--ease-expo)] motion-safe:group-hover:scale-[1.04]"
        />
        <span aria-hidden="true" className="stripes absolute bottom-0 left-0 h-1.5 w-1/4" />
      </div>

      {/* Tear line with notches */}
      <div aria-hidden="true" className="relative -mx-3 my-3 h-5 overflow-hidden">
        <span className="absolute -left-2.5 top-0 size-5 rounded-full bg-ink" />
        <span className="absolute -right-2.5 top-0 size-5 rounded-full bg-ink" />
        <span className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-ink/40" />
      </div>

      <div className="flex flex-1 flex-col gap-3 px-1 pb-1">
        <p className="display text-[clamp(1.6rem,2.2vw,2.1rem)] leading-[0.95]">{title}</p>
        <p className="meta text-[0.7rem] text-ink/65">
          {certificate.issuer}
          {date ? <span className="block pt-1 text-ink">{date}</span> : null}
        </p>
        <a
          href={certificate.file}
          target="_blank"
          rel="noopener noreferrer"
          className="sign mt-auto inline-flex w-fit items-center gap-2 border-2 border-ink px-3 py-2 text-[0.8rem] transition-colors hover:bg-yellow"
        >
          {t.skills.viewCertificate}
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only">
            {title} {t.a11y.newTab}
          </span>
        </a>
      </div>
    </li>
  );
}
