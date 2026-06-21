import { Character } from "@/models/items/character";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { TextButton } from "@/components/text_button";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { ItemView } from "@/components/item_view";
import { ChessKnight } from "lucide-react";
import { Color } from "@/models/color";

export default async function CharacterListPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const characterList: Character[] = await Get("/personagens", token);

  return (
    <MyMenu>
      {characterList.map((character) => (
        <TextButton key={character.id} action={`/characters/${character.id}`}>
          <ItemView
            title={character.nome}
            subtitle={character.criador.nome}
            icon={<ChessKnight color={Color.PRIMARY} size={30} />}
          />
        </TextButton>
      ))}
    </MyMenu>
  );
}
