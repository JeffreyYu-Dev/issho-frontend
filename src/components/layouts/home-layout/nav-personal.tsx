import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import type { LucideIcon } from "@/types";
import { Link } from "@tanstack/react-router";

type PersonalProps = {
  title: string;
  icon: LucideIcon;
  url: string;
  items: { title: string; url: string }[];
};

export const NavPersonal = ({ personal }: { personal: PersonalProps }) => {
  return (
    <SidebarGroup>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link to={personal.url} className="font-medium">
              {personal.title}
            </Link>
          </SidebarMenuButton>
          <SidebarMenuSub>
            {personal.items.map((item) => (
              <SidebarMenuSubItem key={item.title}>
                <SidebarMenuSubButton asChild>
                  <Link to={item.url}>{item.title}</Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
};
