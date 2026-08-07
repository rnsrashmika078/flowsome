"use client";
import React, { ReactNode } from "react";
import  AppSidebar from "@/components/main/appsidebar";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex w-screen h-screen items-center justify-center">
      <AppSidebar />
      <div className="flex flex-col w-full h-full items-center justify-center">
        {children}
      </div>
    </div>
  );
};

export default layout;
