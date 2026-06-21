import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { TextButton } from "@/components/text_button";
import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { BackButton } from "@/components/back_button";
import { ItemView } from "@/components/item_view";
import { Map } from "lucide-react";
import { CampaignUser } from "@/models/relations/campaign_user";
import { Color } from "@/models/color";

export default async function CampaignListPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const campaignUserList: CampaignUser[] = await Get(
    `/usuarios/${id}/campanhas-participadas`,
    token,
  );

  return (
    <MyMenu>
      <BackButton action="/profile" />

      {campaignUserList.map((campaignUser) => (
        <TextButton
          key={campaignUser.id}
          action={`/campaigns/${campaignUser.id}`}
        >
          <ItemView
            title={campaignUser.campanha.nome}
            subtitle={campaignUser.campanha.sistemaRPG.nome}
            icon={<Map color={Color.PRIMARY} size={30} />}
          />
        </TextButton>
      ))}
    </MyMenu>
  );
}
