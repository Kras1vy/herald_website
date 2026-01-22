import { cn } from "@/lib/cn";

import { Container } from "./Container";

export function Section({
  id,
  label,
  title,
  action,
  children,
  className,
}: {
  id?: string;
  label?: string;
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("scroll-mt-24 border-t hairline", className)} id={id}>
      <Container className="py-14 sm:py-20">
        {(label || title) && (
          <header className="mb-8 grid gap-3 sm:mb-10">
            {label && <div className="label text-[0.65rem] text-neutral-600">{label}</div>}
            {title ? (
              <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                <h2 className="text-balance text-2xl font-semibold sm:text-3xl">{title}</h2>
                {action ? <div className="lg:justify-self-end">{action}</div> : null}
              </div>
            ) : action ? (
              <div className="lg:justify-self-end">{action}</div>
            ) : null}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
