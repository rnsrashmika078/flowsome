"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useAppContext } from "@/app/context/appcontext";

const AppSidebar = () => {
  const { thread, setThread } = useAppContext();
  const threads = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  return (
    <div className="fixed top-0 left-0 z-100">
      <SidebarProvider>
        <Sidebar>
          <SidebarContent className="">
            <SidebarHeader className="px-5 py-5">Threads</SidebarHeader>
            <SidebarGroup>
              {threads.map((t) => (
                <div
                  onClick={() => {
                    if (typeof window === "undefined") return;
                    window.location.hash = t;
                    setThread(t);
                  }}
                  className={`  flex-col px-4 mt-1 cursor-pointer transition-all py-2 hover:bg-background select-none rounded-2xl ${
                    thread === t ? "bg-background" : ""
                  } w-full`}
                  key={t}
                >
                  {t}
                </div>
              ))}
            </SidebarGroup>
            <SidebarGroup />
          </SidebarContent>
        </Sidebar>
        <SidebarTrigger />
      </SidebarProvider>
    </div>
  );
};

export default AppSidebar;
