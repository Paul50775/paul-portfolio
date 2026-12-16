import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectsGallery } from "@/components/projects-gallery";

export function Projects() {
  return (
    <section id="projects" className="border-b border-border py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Featured work"
          title="Projects"
          description="A set of sample projects built while training, standing in for Paul's work until live links and repositories are added. Filter by technology to see what each one is built with."
          className="mb-12"
        />
        <ProjectsGallery />
      </Container>
    </section>
  );
}
