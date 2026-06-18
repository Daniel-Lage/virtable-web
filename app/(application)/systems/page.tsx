import { System } from "@/models/items/system";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { MyButton } from "@/components/my_button";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";

export default async function SystemListPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const system: System[] = await Get("/sistemas-rpg", token);

  return (
    <MyMenu>
      <MyButton action={"/home"} className="absolute top-20 left-4">
        Voltar
      </MyButton>

      <MyButton
        action={"/systems/create"}
        className="border-green-500 text-green-500 hover:bg-green-950"
      >
        Criar
      </MyButton>

      {system.map((value) => (
        <MyButton key={value.id} action={"/systems/" + value.id}>
          <div>{value.nome}</div>
        </MyButton>
      ))}
    </MyMenu>
  );
}
