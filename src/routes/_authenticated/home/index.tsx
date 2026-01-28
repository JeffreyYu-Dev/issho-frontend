import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/home/")({
  component: Home,
});

function Home() {
  return <div>home</div>;
}

export default Home;
