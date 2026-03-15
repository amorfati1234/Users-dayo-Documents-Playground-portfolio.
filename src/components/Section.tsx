import type { ReactNode } from "react";

type SectionProps = {
  title: string;
  children: ReactNode;
};

export default function Section({ title, children }: SectionProps) {
  return (
    <section className="border-t border-gray-100 py-16">
      <h2 className="mb-10 text-3xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}
