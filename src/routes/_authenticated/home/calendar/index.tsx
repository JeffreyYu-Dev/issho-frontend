import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/home/calendar/")({
  // TODO: get the
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_authenticated/home/calendar/"!</div>;
}
