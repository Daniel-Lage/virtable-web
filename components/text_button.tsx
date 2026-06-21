import { cn } from "@/app/lib/utils";
import { Color } from "@/models/color";
import Link from "next/link";
import { ReactNode } from "react";

export function TextButton({
  children,
  color = Color.FOREGROUND,
  className,
  action,
}: {
  children: ReactNode;
  color?: Color;
  className?: string;
  action?: string | (() => void);
}) {
  let colorClassName = "";

  switch (color) {
    case Color.PRIMARY:
      colorClassName = "border-[#762CDC] text-[#762CDC] hover:bg-[#762CDC]/10";
      break;
    case Color.FOREGROUND:
      colorClassName = "border-[#FFFFFF] text-[#FFFFFF] hover:bg-[#FFFFFF]/10";
      break;
    case Color.ACTION:
      colorClassName = "border-[#007BFF] text-[#007BFF] hover:bg-[#007BFF]/10";
      break;
    case Color.DANGER:
      colorClassName = "border-[#DC3545] text-[#DC3545] hover:bg-[#DC3545]/10";
      break;
    case Color.WARNING:
      colorClassName = "border-[#6C757D] text-[#6C757D] hover:bg-[#6C757D]/10";
      break;
  }

  if (typeof action === "string") {
    return (
      <Link
        href={action}
        className={cn(
          "bg-opacity-0 hover:bg-opacity-10 cursor-pointer rounded-md border p-2 text-center",
          colorClassName,
          className,
        )}
      >
        <div>{children}</div>
      </Link>
    );
  }

  return (
    <button
      onClick={action}
      className={cn(
        "bg-opacity-0 hover:bg-opacity-10 cursor-pointer rounded-md border p-2 text-center",
        colorClassName,
        className,
      )}
    >
      {children}
    </button>
  );
}
