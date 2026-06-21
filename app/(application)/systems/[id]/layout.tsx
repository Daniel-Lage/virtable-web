import { System } from "@/models/items/system";
import { Delete } from "@/server/delete";
import { Get } from "@/server/get";
import { Earth } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { Header } from "@/components/header";
import { Color } from "@/models/color";

export default async function CampaignLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const system: System = await Get(`/sistemas-rpg/${id}`, token);

  return (
    <>
      <Header
        title={system.nome}
        icon={<Earth color={Color.PRIMARY} size={30} />}
        updateAction={`/systems/${id}/update`}
        deleteAction={async () => {
          "use server";

          await Delete(`/systems/${id}`, token);

          redirect("/systems");
        }}
      />

      {children}
    </>
  );
}
