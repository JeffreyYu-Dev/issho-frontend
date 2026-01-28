import { createRootRoute, Outlet } from "@tanstack/react-router";
import { ThemeProvider } from "@/providers/theme-provider";

export const Route = createRootRoute({
  component: Component,
});

function Component() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="issho-theme">
      <Outlet />
    </ThemeProvider>
  );
}
