import { MyButton } from "@/components/my_button";
import { MyMenu } from "@/components/my_menu";
import { Campaign } from "@/models/items/campaign";
import { Character } from "@/models/items/character";
import { Delete } from "@/server/delete";
import { Get } from "@/server/get";
import { PencilLine, X } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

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

  const character: Character = await Get("/personagens/" + id, token);

  return (
    <div className="flex flex-1 flex-col">
      <div className="w-screen flex justify-center font-black py-2 text-xl h-16 items-center gap-2">
        {character.nome}
        <MyButton action={"/characters/" + id + "/update"}>
          <PencilLine />
        </MyButton>
        <MyButton
          action={async () => {
            "use server";

            await Delete("/personagens/" + id, token);

            redirect("/characters");
          }}
          className="border-red-500 text-red-500 hover:bg-red-950"
        >
          <X />
        </MyButton>
      </div>

      {children}
    </div>
  );
}
