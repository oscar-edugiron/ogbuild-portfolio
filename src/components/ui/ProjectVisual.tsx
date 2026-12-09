import Image from "next/image";
import type { ProjectKind } from "@/content/projects";

type Props = {
  kind: ProjectKind;
  index: string;
  image?: { src: string; alt: string };
  pendingLabel: string;
};

/**
 * Project image. Without a real screenshot it renders a typographic placeholder
 * drawn with hairlines, shaped after the kind of product (browser, phone, dashboard).
 */
export function ProjectVisual({ kind, index, image, pendingLabel }: Props) {
  if (image) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 768px) 66vw, 100vw"
        className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.04]"
      />
    );
  }

  return (
    <div className="hairline-grid absolute inset-0" role="img" aria-label={pendingLabel}>
      <span
        aria-hidden="true"
        className="display absolute -bottom-[0.2em] -left-[0.04em] select-none text-[clamp(8rem,26vw,26rem)] leading-none text-transparent transition-transform duration-[1.4s] ease-[var(--ease-expo)] [-webkit-text-stroke:1px_var(--color-line-strong)] group-hover:translate-x-4"
      >
        {index}
      </span>

      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:-translate-y-2 group-hover:scale-[1.03]"
      >
        {kind === "web" ? <BrowserFrame /> : kind === "mobile" ? <PhoneFrame /> : <DashboardFrame />}
      </div>

      <span className="meta absolute left-4 top-4 flex items-center gap-2 text-faint">
        <span className="size-1.5 bg-lime" />
        {pendingLabel}
      </span>
    </div>
  );
}

function Bar({ className = "" }: { className?: string }) {
  return <span className={`block h-1.5 bg-line-strong ${className}`} />;
}

function BrowserFrame() {
  return (
    <div className="aspect-[16/10] w-[64%] border border-line-strong bg-bg">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="size-1.5 bg-line-strong" />
        <span className="size-1.5 bg-line-strong" />
        <span className="size-1.5 bg-line-strong" />
        <span className="ml-3 h-1.5 w-1/3 bg-line" />
      </div>
      <div className="grid h-[calc(100%-2rem)] grid-cols-12 gap-3 p-[6%]">
        <div className="col-span-7 flex flex-col justify-end gap-2">
          <span className="block h-[18%] w-full bg-ink/80" />
          <span className="block h-[18%] w-3/4 bg-ink/80" />
          <Bar className="mt-3 w-2/3" />
          <Bar className="w-1/2" />
          <span className="mt-3 block h-3 w-1/4 bg-lime" />
        </div>
        <div className="col-span-5 border border-line bg-surface" />
      </div>
    </div>
  );
}

function PhoneFrame() {
  return (
    <div className="aspect-[9/19] h-[78%] border border-line-strong bg-bg p-[7%]">
      <span className="mx-auto mb-[14%] block h-1.5 w-1/3 bg-line-strong" />
      <span className="block h-[7%] w-2/3 bg-ink/80" />
      <Bar className="mt-2 w-1/2" />
      <div className="mt-[14%] space-y-[9%]">
        {[0, 1, 2, 3, 4].map((row) => (
          <div key={row} className="flex items-center justify-between border-b border-line pb-[6%]">
            <Bar className="w-1/2" />
            <span className={`block h-1.5 w-1/5 ${row === 1 ? "bg-lime" : "bg-line-strong"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardFrame() {
  const bars = [38, 62, 48, 80, 56, 70, 44];
  return (
    <div className="grid aspect-[16/10] w-[66%] grid-cols-[22%_1fr] border border-line-strong bg-bg">
      <div className="space-y-3 border-r border-line p-[12%]">
        <span className="block h-2 w-2/3 bg-ink/80" />
        <Bar className="mt-5 w-full" />
        <Bar className="w-4/5" />
        <Bar className="w-full" />
        <Bar className="w-3/5" />
      </div>
      <div className="flex flex-col gap-[5%] p-[5%]">
        <div className="grid grid-cols-3 gap-[4%]">
          {[0, 1, 2].map((cell) => (
            <div key={cell} className="border border-line p-[10%]">
              <Bar className="w-1/2" />
              <span className="mt-2 block h-2.5 w-3/4 bg-ink/70" />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-[3%] border border-line p-[4%]">
          {bars.map((height, bar) => (
            <span
              key={bar}
              className={`block flex-1 ${bar === 3 ? "bg-lime" : "bg-line-strong"}`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
