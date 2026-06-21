import { ReactNode } from "react";

export function ItemView({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 p-2">
      <div className="h-min w-min rounded-full border-2 border-[#762CDC] p-2">
        {icon}
      </div>
      <div className="gap-[-5px] text-start">
        <h2 className="text-xl/tight">{title}</h2>
        {subtitle && <h3 className="text-gray-500">{subtitle}</h3>}
      </div>
    </div>
  );
}
