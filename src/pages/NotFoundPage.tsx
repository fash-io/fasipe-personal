import Arrow from "../components/Arrow";
import PageIntro from "../components/PageIntro";

export default function NotFoundPage() {
  return (
    <section>
      <PageIntro label="404" title="That page isn’t here." />
      <a className="group inline-flex items-center gap-2 text-sm" href="/">
        Back to the beginning
        <Arrow />
      </a>
    </section>
  );
}
