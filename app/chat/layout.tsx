"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import React, { ReactNode } from "react";
import { useAppContext } from "../context/appcontext";
import { AppSidebar } from "@/components/main/sidebar";

const layout = ({ children }: { children: ReactNode }) => {
  

  return (
    <div className="flex w-screen h-screen items-center justify-center">
      <AppSidebar/>
      <div className="flex flex-col w-full h-full items-center justify-center">
        {children}
      </div>
    </div>
  );
};

export default layout;
