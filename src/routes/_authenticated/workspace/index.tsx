import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/workspace/")({
  component: Workspace,
});

// maybe in a workspace the layout will be different?

// different views
// - file tree
// - editing
// everything
function Workspace() {
  return <div>workspace</div>;
}

export default Workspace;
