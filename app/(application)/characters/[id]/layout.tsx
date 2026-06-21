import { Character } from "@/models/items/character";
import { Delete } from "@/server/delete";
import { Get } from "@/server/get";
import { ChessKnight } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { Header } from "@/components/header";
import { Color } from "@/models/color";

export default async function CharacterLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const character: Character = await Get(`/personagens/${id}`, token);

  return (
    <>
      <Header
        title={character.nome}
        subtitle={character.criador.nome}
        icon={<ChessKnight color={Color.PRIMARY} size={30} />}
        updateAction={`/characters/${id}/update`}
        deleteAction={async () => {
          "use server";

          await Delete(`/personagens/${id}`, token);

          redirect("/characters");
        }}
      />

      {children}
    </>
  );
}
