import type { ReactNode } from "react";

type InfoSectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function InfoSection({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: InfoSectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 ${className}`.trim()}
    >
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-200/60 ring-1 ring-slate-100/80 sm:p-8">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E11D48]">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0c1e3d] sm:text-3xl">
          {title}
        </h2>
        <div className="mt-6 text-slate-600">{children}</div>
      </div>
    </section>
  );
}
