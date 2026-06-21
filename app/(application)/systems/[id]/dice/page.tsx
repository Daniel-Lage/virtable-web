import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { TextButton } from "@/components/text_button";
import { Color } from "@/models/color";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { Dice } from "@/models/items/dice";
import { BackButton } from "@/components/back_button";
import { ItemView } from "@/components/item_view";
import { Dice6 } from "lucide-react";

export default async function SystemDiceListPage({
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

  const diceList: Dice[] = await Get(`/sistemas-rpg/${id}/dados`, token);

  return (
    <MyMenu>
      <BackButton action={`/systems/${id}`} />

      <TextButton action={`/systems/${id}/dice/create`} color={Color.ACTION}>
        Criar Dado
      </TextButton>

      {diceList.map((dice) => (
        <TextButton key={dice.id} action={`/dice/${dice.id}`}>
          <ItemView
            title={dice.nome}
            subtitle={dice.sistemaRPG.nome}
            icon={<Dice6 color={Color.PRIMARY} size={30} />}
          />
        </TextButton>
      ))}
    </MyMenu>
  );
}
