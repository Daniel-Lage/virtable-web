"use client";

import { NavButton } from "@/components/nav_button";
import { ChessKnight, Earth, Map, UserRound, UsersRound } from "lucide-react";
import { usePathname } from "next/navigation";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-screen">
      <div className="flex h-full w-20 flex-col items-center gap-4 border-r-2 border-[#762CDC] pt-20">
        <NavButton
          action="/profile"
          active={pathname.startsWith("/profile")}
          icon={<UserRound size={30} />}
        />
        <NavButton
          action="/users"
          active={pathname.startsWith("/users")}
          icon={<UsersRound size={30} />}
        />
        <NavButton
          action="/systems"
          active={pathname.startsWith("/systems")}
          icon={<Earth size={30} />}
        />
        <NavButton
          action="/campaigns"
          active={pathname.startsWith("/campaigns")}
          icon={<Map size={30} />}
        />
        <NavButton
          action="/characters"
          active={pathname.startsWith("/characters")}
          icon={<ChessKnight size={30} />}
        />
      </div>
      <div className="flex h-full w-full flex-col items-center gap-4">
        {children}
      </div>
    </div>
  );
}
