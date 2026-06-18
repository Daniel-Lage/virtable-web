import { CampaignCharacter } from "@/models/relations/campaign_character";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { MyButton } from "@/components/my_button";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";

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

  const character: CampaignCharacter[] = await Get(
    "/campanhas/" + id + "/personagens",
    token,
  );

  return (
    <MyMenu>
      <MyButton action={"/campaigns/" + id} className="absolute top-20 left-4">
        Voltar
      </MyButton>

      <MyButton
        action={"/campaigns/" + id + "/characters/create"}
        className="border-green-500 text-green-500 hover:bg-green-950"
      >
        Adicionar Personagem
      </MyButton>

      {character.map((value) => (
        <MyButton key={value.id} action={"/campaigns/" + value.id}>
          <div>{value.personagem.nome}</div>
        </MyButton>
      ))}
    </MyMenu>
  );
}
