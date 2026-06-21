import { ReactNode } from "react";

export function MyMenu({ children }: { children: ReactNode }) {
  return (
    <div className="m-4 flex w-min min-w-100 flex-col items-stretch gap-2 text-center">
      {children}
    </div>
  );
}
