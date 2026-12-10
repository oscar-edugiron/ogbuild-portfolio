import Image from "next/image";
import type { ProjectKind } from "@/content/projects";

type Props = {
  kind: ProjectKind;
  index: string;
  title: string;
  image?: { src: string; alt: string };
  pendingLabel: string;
  sizes?: string;
};

/**
 * Project image. Until a real screenshot exists, it renders a placeholder drawn with
 * lines and blocks in the brand palette, shaped after the kind of product.
 */
export function ProjectVisual({ kind, index, title, image, pendingLabel, sizes = "(min-width: 768px) 66vw, 100vw" }: Props) {
  if (image) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.04]"
      />
    );
  }

  return (
    <div className="night-grid absolute inset-0 overflow-hidden bg-ash" role="img" aria-label={`${title} — ${pendingLabel}`}>
      <span
        aria-hidden="true"
        className="display absolute -bottom-[0.16em] -right-[0.02em] select-none text-[clamp(7rem,24vw,22rem)] leading-none text-transparent [-webkit-text-stroke:2px_rgb(255_214_0/0.35)]"
      >
        {index}
      </span>

      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:-translate-y-2 group-hover:scale-[1.03]"
      >
        {kind === "web" ? <BrowserFrame /> : kind === "mobile" ? <PhoneFrame /> : kind === "automation" ? <DocumentFrame /> : <DashboardFrame />}
      </div>

      <span className="meta absolute left-4 top-4 flex items-center gap-2 text-fog">
        <span className="size-2 bg-yellow" />
        {pendingLabel}
      </span>
    </div>
  );
}

function Bar({ className = "" }: { className?: string }) {
  return <span className={`block h-1.5 bg-ivory/25 ${className}`} />;
}

function BrowserFrame() {
  return (
    <div className="aspect-[16/10] w-[66%] border-2 border-ivory/70 bg-ink">
      <div className="flex items-center gap-1.5 border-b-2 border-ivory/20 px-3 py-2">
        <span className="size-2 bg-yellow" />
        <span className="size-2 bg-ivory/40" />
        <span className="size-2 bg-ivory/40" />
        <span className="ml-3 h-1.5 w-1/3 bg-ivory/20" />
      </div>
      <div className="grid h-[calc(100%-2.1rem)] grid-cols-12 gap-3 p-[6%]">
        <div className="col-span-7 flex flex-col justify-end gap-2">
          <span className="block h-[20%] w-full bg-ivory" />
          <span className="block h-[20%] w-2/3 bg-ivory" />
          <Bar className="mt-3 w-3/4" />
          <Bar className="w-1/2" />
          <span className="mt-3 block h-4 w-1/3 bg-yellow" />
        </div>
        <div className="halftone col-span-5 bg-yellow" />
      </div>
    </div>
  );
}

function PhoneFrame() {
  return (
    <div className="aspect-[9/19] h-[80%] border-2 border-ivory/70 bg-ink p-[7%]">
      <span className="mx-auto mb-[14%] block h-1.5 w-1/3 bg-ivory/40" />
      <span className="block h-[8%] w-3/4 bg-ivory" />
      <Bar className="mt-2 w-1/2" />
      <div className="mt-[14%] space-y-[9%]">
        {[0, 1, 2, 3, 4].map((row) => (
          <div key={row} className="flex items-center justify-between border-b border-ivory/15 pb-[6%]">
            <Bar className="w-1/2" />
            <span className={`block h-2 w-1/5 ${row === 1 ? "bg-yellow" : "bg-ivory/30"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardFrame() {
  const bars = [38, 62, 48, 86, 56, 72, 44, 64];
  return (
    <div className="grid aspect-[16/10] w-[70%] grid-cols-[22%_1fr] border-2 border-ivory/70 bg-ink">
      <div className="space-y-3 border-r-2 border-ivory/15 p-[12%]">
        <span className="block h-3 w-2/3 bg-yellow" />
        <Bar className="mt-5 w-full" />
        <Bar className="w-4/5" />
        <Bar className="w-full" />
        <Bar className="w-3/5" />
      </div>
      <div className="flex flex-col gap-[5%] p-[5%]">
        <div className="grid grid-cols-3 gap-[4%]">
          {[0, 1, 2].map((cell) => (
            <div key={cell} className={`p-[10%] ${cell === 0 ? "bg-yellow" : "border-2 border-ivory/15"}`}>
              <span className={`block h-1.5 w-1/2 ${cell === 0 ? "bg-ink/40" : "bg-ivory/25"}`} />
              <span className={`mt-2 block h-3 w-3/4 ${cell === 0 ? "bg-ink" : "bg-ivory"}`} />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-[3%] border-2 border-ivory/15 p-[4%]">
          {bars.map((height, bar) => (
            <span
              key={bar}
              className={`block flex-1 ${bar === 3 ? "bg-yellow" : "bg-ivory/30"}`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Invoice → JSON: the automation story in one image. */
function DocumentFrame() {
  return (
    <div className="flex w-[74%] items-center justify-between gap-[4%]">
      <div className="aspect-[3/4] w-[36%] rotate-[-4deg] border-2 border-ivory/70 bg-ivory p-[5%]">
        <span className="block h-2 w-1/2 bg-ink" />
        <span className="mt-2 block h-1 w-1/3 bg-ink/40" />
        <div className="mt-[18%] space-y-2">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="flex justify-between">
              <span className="block h-1 w-1/2 bg-ink/40" />
              <span className={`block h-1 w-1/5 ${row === 2 ? "bg-yellow" : "bg-ink/40"}`} />
            </div>
          ))}
        </div>
        <span className="mt-[20%] block h-2.5 w-2/5 bg-yellow" />
      </div>
      <div className="flex flex-1 flex-col items-center gap-2">
        <span className="meta text-yellow">Textract</span>
        <span className="block h-0.5 w-full bg-yellow" />
        <span className="meta text-fog">→</span>
      </div>
      <div className="aspect-[3/4] w-[36%] border-2 border-ivory/70 bg-ink p-[6%] font-mono text-[0.55rem] leading-relaxed text-ivory/60 sm:text-[0.65rem]">
        <span className="text-yellow">{"{"}</span>
        <span className="block pl-2">&quot;rtn&quot;: …,</span>
        <span className="block pl-2">&quot;fecha&quot;: …,</span>
        <span className="block pl-2">&quot;total&quot;: …</span>
        <span className="text-yellow">{"}"}</span>
      </div>
    </div>
  );
}
