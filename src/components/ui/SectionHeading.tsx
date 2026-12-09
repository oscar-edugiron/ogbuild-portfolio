import { MaskedLines } from "./MaskedLines";

type Props = {
  index: string;
  label: string;
  title: readonly string[];
  /** Optional text shown under the label (desktop) / under the title (mobile). */
  aside?: React.ReactNode;
  id?: string;
};

export function SectionHeading({ index, label, title, aside, id }: Props) {
  return (
    <header className="grid gap-y-6 border-t border-line pt-5 md:grid-cols-12 md:gap-x-6">
      <div className="flex flex-col justify-between gap-6 md:col-span-3">
        <p className="meta text-muted">
          <span className="text-faint">({index})</span> <span>{label}</span>
        </p>
        {aside ? <div className="hidden max-w-[16rem] text-sm text-muted md:block">{aside}</div> : null}
      </div>
      <h2
        id={id}
        data-reveal="lines"
        className="display text-[clamp(3rem,9vw,9.5rem)] leading-[0.86] md:col-span-9"
      >
        <MaskedLines lines={title} lineClassNames={["", "md:pl-[8vw]"]} />
      </h2>
      {aside ? <div className="max-w-md text-sm text-muted md:hidden">{aside}</div> : null}
    </header>
  );
}
