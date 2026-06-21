import { Campaign } from "@/models/items/campaign";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { TextButton } from "@/components/text_button";
import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { BackButton } from "@/components/back_button";
import { ItemView } from "@/components/item_view";
import { Map } from "lucide-react";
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

  const campaignList: Campaign[] = await Get(
    `/usuarios/${id}/campanhas-mestradas`,
    token,
  );

  return (
    <MyMenu>
      <BackButton action="/profile" />

      {campaignList.map((campaign) => (
        <TextButton key={campaign.id} action={`/campaigns/${campaign.id}`}>
          <ItemView
            title={campaign.nome}
            subtitle={campaign.sistemaRPG.nome}
            icon={<Map color={Color.PRIMARY} size={30} />}
          />
        </TextButton>
      ))}
    </MyMenu>
  );
}
