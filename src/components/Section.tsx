import React from "react";

type SectionProps = {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  variant?: "default" | "muted";
};

const variantClass = {
  default: "",
  muted: "bg-neutral-50 dark:bg-neutral-900",
};

export function Section({ id, title, subtitle, children, variant = "default" }: SectionProps) {
  return (
    <section id={id} className={`py-16 ${variantClass[variant]}`}>
      <div className="mx-auto w-full max-w-5xl px-6">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">{title}</h2>
          {subtitle ? (
            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">{subtitle}</p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

// 하위 호환성 유지
export function SectionA(props: Omit<SectionProps, "variant">) {
  return <Section {...props} variant="default" />;
}

export function SectionB(props: Omit<SectionProps, "variant">) {
  return <Section {...props} variant="muted" />;
}
