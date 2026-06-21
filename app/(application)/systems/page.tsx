import { System } from "@/models/items/system";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { TextButton } from "@/components/text_button";
import { Color } from "@/models/color";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { Earth } from "lucide-react";
import { ItemView } from "@/components/item_view";

export default async function SystemListPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const systemList: System[] = await Get("/sistemas-rpg", token);

  return (
    <MyMenu>
      <TextButton action="/systems/create" color={Color.ACTION}>
        Criar Sistema RPG
      </TextButton>

      {systemList.map((system) => (
        <TextButton key={system.id} action={`/systems/${system.id}`}>
          <ItemView
            title={system.nome}
            icon={<Earth color={Color.PRIMARY} size={30} />}
          />
        </TextButton>
      ))}
    </MyMenu>
  );
}
