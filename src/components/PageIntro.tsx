import Eyebrow from "./Eyebrow";

export default function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="mb-[53px] max-w-[650px] max-[600px]:mb-10">
      <Eyebrow>{label}</Eyebrow>
      <h1 className="mb-4 max-w-[610px] text-[clamp(38px,6vw,58px)] leading-[1.08] font-[450] tracking-[-0.065em]">
        {title}
      </h1>
      {description && (
        <p className="mb-0 max-w-[540px] text-[clamp(17px,2.2vw,20px)] leading-[1.65] tracking-[-0.02em] text-muted">
          {description}
        </p>
      )}
    </section>
  );
}
