import { Campaign } from "@/models/items/campaign";
import { Delete } from "@/server/delete";
import { Get } from "@/server/get";
import { Map } from "lucide-react";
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

  const campaign: Campaign = await Get(`/campanhas/${id}`, token);

  return (
    <>
      <Header
        title={campaign.nome}
        subtitle={campaign.sistemaRPG.nome}
        icon={<Map color={Color.PRIMARY} size={30} />}
        updateAction={`/campaigns/${id}/update`}
        deleteAction={async () => {
          "use server";

          await Delete(`/campanhas/${id}`, token);

          redirect("/campaigns");
        }}
      />

      {children}
    </>
  );
}
