import { Character } from "@/models/items/character";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { MyButton } from "@/components/my_button";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { Dice } from "@/models/items/dice";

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

  const diceList: Dice[] = await Get("/sistemas-rpg/" + id + "/dados", token);

  return (
    <MyMenu>
      <MyButton action={"/characters/create"}>Criar</MyButton>

      {diceList.map((value) => (
        <MyButton key={value.id} action={"/characters/" + value.id}>
          <div>{value.nome}</div>
        </MyButton>
      ))}
    </MyMenu>
  );
}
