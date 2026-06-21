import { PencilLine, X } from "lucide-react";
import { ReactNode } from "react";
import { IconButton } from "./icon_button";
import { ItemView } from "./item_view";
import { Color } from "@/models/color";

export function Header({
  title,
  subtitle,
  updateAction,
  deleteAction,
  icon,
}: {
  title: string;
  subtitle?: string;
  updateAction?: string | (() => void);
  deleteAction?: string | (() => void);
  icon?: ReactNode;
}) {
  return (
    <div className="flex h-16 w-full items-center justify-center gap-2 border-b-2 border-[#762cdc] py-2 text-xl font-black">
      <ItemView title={title} subtitle={subtitle} icon={icon} />

      {updateAction && (
        <IconButton action={updateAction}>
          <PencilLine />
        </IconButton>
      )}
      {deleteAction && (
        <IconButton action={deleteAction} color={Color.DANGER}>
          <X />
        </IconButton>
      )}
    </div>
  );
}
