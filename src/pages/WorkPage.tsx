import PageIntro from "../components/PageIntro";
import ProjectList from "../components/ProjectList";

export default function WorkPage() {
  return (
    <>
      <PageIntro
        description="Some are personal projects; others are contributions to work built with other people."
        label="Selected work"
        title="A few things I’ve been part of."
      />
      <ProjectList />
    </>
  );
}
