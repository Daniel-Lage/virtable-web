import { ReactNode } from "react";
import { IconButton } from "./icon_button";
import { Color } from "@/models/color";

export function NavButton({
  icon,
  action,
  active,
}: {
  icon: ReactNode;
  action?: string | (() => void);
  active: boolean;
}) {
  return (
    <IconButton
      action={action}
      className="border-2"
      color={active ? Color.PRIMARY : Color.FOREGROUND}
    >
      {icon}
    </IconButton>
  );
}
