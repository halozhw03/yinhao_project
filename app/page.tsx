"use client";

import { FloatingDock } from "@/components/ui/floating-dock";
import { Home as HomeIcon, FolderOpen, UserCircle } from "lucide-react";

export default function Home() {
  const dockItems = [
    {
      title: "Home",
      icon: <HomeIcon className="h-full w-full text-gray-200" />,
      href: "#",
    },
    {
      title: "Projects",
      icon: <FolderOpen className="h-full w-full text-gray-200" />,
      href: "#",
    },
    {
      title: "About me",
      icon: <UserCircle className="h-full w-full text-gray-200" />,
      href: "#",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-black">
      <FloatingDock
        items={dockItems}
        desktopClassName="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
        mobileClassName="fixed bottom-8 right-8 z-50"
      />
    </div>
  );
}
