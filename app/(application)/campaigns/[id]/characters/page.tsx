import { CampaignCharacter } from "@/models/relations/campaign_character";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { TextButton } from "@/components/text_button";
import { Color } from "@/models/color";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { BackButton } from "@/components/back_button";
import { ItemView } from "@/components/item_view";
import { ChessKnight } from "lucide-react";

export default async function CampaignCharacterListPage({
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

  const campaignCharacterList: CampaignCharacter[] = await Get(
    `/campanhas/${id}/personagens`,
    token,
  );

  return (
    <MyMenu>
      <BackButton action={`/campaigns/${id}`} />

      <TextButton
        action={`/campaigns/${id}/characters/add_character`}
        color={Color.ACTION}
      >
        Adicionar Personagem
      </TextButton>

      {campaignCharacterList.map((campaignCharacter) => (
        <TextButton
          key={campaignCharacter.id}
          action={`/campaigns/${campaignCharacter.id}`}
        >
          <ItemView
            title={campaignCharacter.personagem.nome}
            subtitle={campaignCharacter.personagem.criador.nome}
            icon={<ChessKnight color={Color.PRIMARY} size={30} />}
          />
        </TextButton>
      ))}
    </MyMenu>
  );
}
