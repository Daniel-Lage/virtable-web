import { ChevronLeft } from "lucide-react";
import Link from "next/link";

export function BackButton({ action }: { action: string }) {
  return (
    <Link
      href={action}
      className="border-#e5e7eb absolute top-20 left-4 h-min w-min cursor-pointer rounded-full border p-2 text-center hover:bg-gray-900"
    >
      <ChevronLeft />
    </Link>
  );
}
