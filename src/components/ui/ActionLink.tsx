import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  /** solid = theme's strong colour (ink on light/yellow, yellow on dark); outline = bordered. */
  variant?: "solid" | "outline";
  external?: boolean;
  icon?: React.ReactNode;
  className?: string;
  /** Screen-reader note for links that open in a new tab. */
  newTabLabel?: string;
  /** File name to save the link as (download link). */
  download?: string;
  /** Extra screen-reader text, e.g. file type and size. */
  srNote?: string;
};

/** Signage-style call to action. Square corners, heavy expanded label, sliding arrow. */
export function ActionLink({
  href,
  children,
  variant = "solid",
  external,
  icon,
  className = "",
  newTabLabel = "(se abre en una pestaña nueva)",
  download,
  srNote,
}: Props) {
  const base =
    "group sign relative inline-flex h-14 items-center gap-4 overflow-hidden px-6 text-[0.8rem] transition-colors duration-500";
  const styles = variant === "solid" ? "btn-solid" : "btn-outline";

  return (
    <a
      href={href}
      className={`${base} ${styles} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download } : {})}
    >
      <span className="relative">{children}</span>
      {srNote ? <span className="sr-only"> ({srNote})</span> : null}
      {external ? <span className="sr-only">{newTabLabel}</span> : null}
      <span className="relative block size-4 overflow-hidden" aria-hidden="true">
        {icon ?? (
          <>
            <ArrowUpRight className="absolute inset-0 size-4 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full group-hover:translate-x-full" />
            <ArrowUpRight className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0 group-hover:translate-y-0" />
          </>
        )}
      </span>
    </a>
  );
}
