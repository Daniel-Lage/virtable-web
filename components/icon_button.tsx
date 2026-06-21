import { ReactNode } from "react";
import { TextButton } from "./text_button";
import { cn } from "@/app/lib/utils";
import { Color } from "@/models/color";

export function IconButton({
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
  return (
    <TextButton
      color={color}
      className={cn("h-min w-min", className)}
      action={action}
    >
      {children}
    </TextButton>
  );
}
