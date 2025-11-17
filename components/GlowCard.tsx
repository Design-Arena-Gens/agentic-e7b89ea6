import type { ReactNode } from "react";

interface GlowCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  accent?: string;
}

export function GlowCard({ title, description, icon, accent = "#a478ff" }: GlowCardProps) {
  return (
    <article
      className="glass relative flex flex-col gap-3 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-40px_rgba(164,120,255,0.9)]"
      style={{ borderColor: `${accent}33` }}
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
        style={{
          boxShadow: `0 0 1px 1px ${accent}33`,
          background: `radial-gradient(circle at top left, ${accent}55, transparent 55%)`
        }}
      />
      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-2xl">
        {icon}
      </div>
      <h3 className="relative text-xl font-semibold text-white">{title}</h3>
      <p className="relative text-sm leading-relaxed text-white/70">{description}</p>
    </article>
  );
}
