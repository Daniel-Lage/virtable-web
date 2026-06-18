import { MyButton } from "@/components/my_button";
import { MyMenu } from "@/components/my_menu";
import { cookies } from "next/headers";

import { redirect } from "next/navigation";

export default async function HomePage() {
  const cookieStore = await cookies();

  if (cookieStore.get("token") == null) {
    redirect("/login");
  }

  return (
    <MyMenu>
      <MyButton action="/profile">Perfil</MyButton>
      <MyButton action="/systems">Sistemas RPG</MyButton>
      <MyButton action="/users">Usuarios</MyButton>
      <MyButton action="/campaigns">Campanhas</MyButton>
      <MyButton action="/characters">Personagem</MyButton>
      <MyButton
        className="text-red-500 border-red-500 hover:bg-red-950"
        action={async () => {
          "use server";
          const actionCookieStore = await cookies();

          actionCookieStore.delete("token");

          redirect("/login");
        }}
      >
        Sair da Conta
      </MyButton>
    </MyMenu>
  );
}
