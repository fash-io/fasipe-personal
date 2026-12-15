import type { ReactNode } from "react";

export default function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4.5 font-mono text-[11px] leading-[1.5] tracking-[0.045em] text-muted uppercase">
      {children}
    </p>
  );
}
