import { HomeLayout } from "@/components/layouts/home-layout/home-layout";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated")({
  component: RouteComponent,
});

function RouteComponent() {
  // TODO: make sidebar and construct layout
  return (
    <HomeLayout title="hi">
      <Outlet />
    </HomeLayout>
  );
}
