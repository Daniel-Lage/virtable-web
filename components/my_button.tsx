import Link from "next/link";
import { ReactNode } from "react";

export async function MyButton({
  children,
  className: cn = "",
  action,
}: {
  children: ReactNode;
  className?: string;
  action?: string | (() => void);
}) {
  const className =
    "text-center cursor-pointer border-gray-200 border rounded-md p-2 hover:bg-gray-900 " +
    cn;

  if (typeof action === "string") {
    return (
      <Link href={action} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={action} className={className}>
      {children}
    </button>
  );
}
