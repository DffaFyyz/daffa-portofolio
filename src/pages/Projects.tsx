import { Container } from "../layout/Container";
import { SelectedProjects } from "../components/sections/SelectedProjects";

export function Projects() {
  return (
    <Container className="relative z-10 pt-36 pb-24">
      <SelectedProjects />
    </Container>
  );
}
