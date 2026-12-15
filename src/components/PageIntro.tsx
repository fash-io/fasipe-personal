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
    <section className="mb-section max-w-reading max-mobile:mb-section-mobile">
      <Eyebrow>{label}</Eyebrow>
      <h1 className="mb-copy font-display text-page-title text-copy">
        {title}
      </h1>
      {description && (
        <p className="mb-0 max-w-reading text-lead text-muted">
          {description}
        </p>
      )}
    </section>
  );
}
