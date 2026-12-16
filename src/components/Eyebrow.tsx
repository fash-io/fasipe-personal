import type { ReactNode } from "react";

export default function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="hidden mb-eyebrow text-meta font-medium tracking-meta text-muted uppercase">
      {children}
    </p>
  );
}
