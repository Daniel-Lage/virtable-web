import { Character } from "@/models/items/character";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { MyButton } from "@/components/my_button";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { SheetField } from "@/models/items/sheet_field";

export default async function SystemSheetPage({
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

  const sheetFieldList: SheetField[] = await Get(
    "/sistemas-rpg/" + id + "/campos-ficha",
    token,
  );

  return (
    <MyMenu>
      <MyButton action={"/systems/" + id} className="absolute top-20 left-4">
        Voltar
      </MyButton>

      <MyButton
        action={"/systems/" + id + "/sheet/add_field"}
        className="border-green-500 text-green-500 hover:bg-green-950"
      >
        Adicionar Campo
      </MyButton>
      <h2>Campos da ficha</h2>
      <hr />
      {sheetFieldList.map((value) => (
        <div key={value.id}>{value.nome}</div>
      ))}
      <MyButton
        action={"/systems/" + id + "/sheet/create_character"}
        className="border-green-500 text-green-500 hover:bg-green-950"
      >
        Criar Personagem
      </MyButton>
    </MyMenu>
  );
}
