import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  external?: boolean;
  icon?: React.ReactNode;
  className?: string;
};

/** Rectangular call-to-action. No rounded corners, by design. */
export function ActionLink({ href, children, variant = "solid", external, icon, className = "" }: Props) {
  const base =
    "group meta inline-flex h-12 items-center gap-3 px-5 transition-colors duration-500 ease-[var(--ease-expo)]";
  const styles =
    variant === "solid"
      ? "bg-lime text-lime-ink hover:bg-ink"
      : "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-bg";

  return (
    <a
      href={href}
      className={`${base} ${styles} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span>
      <span className="relative block size-4 overflow-hidden" aria-hidden="true">
        {icon ?? (
          <>
            <ArrowUpRight className="absolute inset-0 size-4 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-full group-hover:-translate-y-full" />
            <ArrowUpRight className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0 group-hover:translate-y-0" />
          </>
        )}
      </span>
    </a>
  );
}
