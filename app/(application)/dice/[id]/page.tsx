import { MyMenu } from "@/components/my_menu";
import { cookies } from "next/headers";

import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";
import { Dice } from "@/models/items/dice";
import { Get } from "@/server/get";
import { TextButton } from "@/components/text_button";
import { RollDiceButton } from "@/components/roll_dice_button";

export default async function DicePage({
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

  const dice: Dice = await Get(`/dados/${id}`, token);

  return (
    <MyMenu>
      <BackButton action="/dice" />

      <TextButton action={`/dice/${id}/modifiers`}>Modificadores</TextButton>

      <RollDiceButton dice={dice} />
    </MyMenu>
  );
}
