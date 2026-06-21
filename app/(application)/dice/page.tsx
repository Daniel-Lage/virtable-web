import { Dice } from "@/models/items/dice";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { TextButton } from "@/components/text_button";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { ItemView } from "@/components/item_view";
import { Dice6 } from "lucide-react";
import { Color } from "@/models/color";

export default async function DiceListPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const diceList: Dice[] = await Get("/dados", token);

  return (
    <MyMenu>
      {diceList.map((dice) => (
        <TextButton key={dice.id} action={`/dice/${dice.id}`}>
          <ItemView
            title={dice.nome}
            subtitle={`D${dice.limite}`}
            icon={<Dice6 color={Color.PRIMARY} size={30} />}
          />
        </TextButton>
      ))}
    </MyMenu>
  );
}
