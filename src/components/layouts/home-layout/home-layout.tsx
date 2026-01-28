import type React from "react";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "../../ui/sidebar";
import { HomeSidebar } from "./home-sidebar";
import { ModeToggle } from "@/components/mode-toggle";

type HomeLayoutProps = {
  children: React.ReactNode;
  title: string;
};

export const HomeLayout = ({ children, title }: HomeLayoutProps) => {
  return (
    <SidebarProvider>
      <HomeSidebar />
      <SidebarInset>
        <header className="flex px-4 h-12 items-center ">
          <SidebarTrigger />
        </header>
        <main>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
};
