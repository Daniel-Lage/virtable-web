import { ReactNode } from "react";

export function MyMenu({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col flex-1 justify-center bg-zinc-50 font-sans dark:bg-black gap-2 items-stretch p-20 text-center">
      {children}
    </div>
  );
}
