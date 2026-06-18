import { Character } from "@/models/items/character";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { MyButton } from "@/components/my_button";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";

export default async function CharacterListPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const characterList: Character[] = await Get("/personagens", token);

  return (
    <MyMenu>
      <MyButton action={"/home"} className="absolute top-20 left-4">
        Voltar
      </MyButton>

      {characterList.map((value) => (
        <MyButton key={value.id} action={"/characters/" + value.id}>
          <div>{value.nome}</div>
        </MyButton>
      ))}
    </MyMenu>
  );
}
