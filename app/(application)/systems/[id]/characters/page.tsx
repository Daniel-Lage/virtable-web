import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { TextButton } from "@/components/text_button";
import { Color } from "@/models/color";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { Campaign } from "@/models/items/campaign";
import { BackButton } from "@/components/back_button";
import { ItemView } from "@/components/item_view";
import { Map } from "lucide-react";

export default async function SystemCampaignListPage({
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

  const characterList: Campaign[] = await Get(
    `/sistemas-rpg/${id}/personagens`,
    token,
  );

  return (
    <MyMenu>
      <BackButton action={`/systems/${id}`} />

      <TextButton
        action={`/systems/${id}/characters/create`}
        color={Color.ACTION}
      >
        Criar Personagem
      </TextButton>

      {characterList.map((character) => (
        <TextButton key={character.id} action={`/characters/${character.id}`}>
          <ItemView
            title={character.nome}
            subtitle={character.sistemaRPG.nome}
            icon={<Map color={Color.PRIMARY} size={30} />}
          />
        </TextButton>
      ))}
    </MyMenu>
  );
}
