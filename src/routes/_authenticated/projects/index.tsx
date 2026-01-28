import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/projects/")({
  component: Projects,
});

// TODO: home will contain a way to select a project to work on free users will only be able to join at max 3 projects
// TODO: Pro users will be able to more than 3

function Projects() {
  return <div>projects</div>;
}

export default Projects;
