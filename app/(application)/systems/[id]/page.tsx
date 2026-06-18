import { MyButton } from "@/components/my_button";
import { MyMenu } from "@/components/my_menu";
import { System } from "@/models/items/system";
import { Delete } from "@/server/delete";
import { Get } from "@/server/get";
import { cookies } from "next/headers";

import { redirect } from "next/navigation";

export default async function SystemPage({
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

  return (
    <MyMenu>
      <MyButton action={"/systems"} className="absolute top-20 left-4">
        Voltar
      </MyButton>
      <MyButton action={"/systems/" + id + "/sheet"}>Ficha</MyButton>
      <MyButton action={"/systems/" + id + "/dice"}>Dados</MyButton>
    </MyMenu>
  );
}
