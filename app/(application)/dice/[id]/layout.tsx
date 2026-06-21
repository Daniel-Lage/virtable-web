import { Dice } from "@/models/items/dice";
import { Delete } from "@/server/delete";
import { Get } from "@/server/get";
import { Dice6 } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { Header } from "@/components/header";
import { Color } from "@/models/color";

export default async function DiceLayout({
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

  const dice: Dice = await Get(`/dados/${id}`, token);

  return (
    <>
      <Header
        title={dice.nome}
        subtitle={`D${dice.limite}`}
        icon={<Dice6 color={Color.PRIMARY} size={30} />}
        updateAction={`/dice/${id}/update`}
        deleteAction={async () => {
          "use server";

          await Delete(`/dados/${id}`, token);

          redirect("/dice");
        }}
      />

      {children}
    </>
  );
}
