import { Link } from "@tanstack/react-router";
import { Command, Rocket, Settings, User } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import type React from "react";
import { NavUser } from "./nav-user";
import { NavPersonal } from "./nav-personal";
import { paths } from "@/config/paths";

const temporaryUser = {
  name: "shadcn",
  email: "m@example.com",
  avatar: "/avatars/shadcn.jpg",
};

const sidebarData = {
  personal: {
    title: "Personal",
    url: paths.app.root.getHref(),
    icon: User,
    items: [
      {
        title: "calendar",
        url: paths.app.root.calendar.getHref("123"),
      },
    ],
  },

  workspaces: {
    title: "Workspaces",
    icon: Rocket,
    starred: [],
    recent: [],
  },
  navSecondary: [{ title: "settings", icon: Settings }],
};

export const HomeSidebar = ({
  ...props
}: React.ComponentProps<typeof Sidebar>) => {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size={"lg"} asChild>
              <Link to="/">
                {/* TODO: replace with actual logo and text */}
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Acme Inc</span>
                  <span className="truncate text-xs">Enterprise</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavPersonal personal={sidebarData.personal} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={temporaryUser} />
      </SidebarFooter>
    </Sidebar>
  );
};
