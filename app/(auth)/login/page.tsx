import { TextButton } from "@/components/text_button";
import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { LogIn } from "@/models/items/user";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const cookieStore = await cookies();

  if (cookieStore.get("token")) {
    redirect("/profile");
  }

  return (
    <MyMenu>
      <MyForm
        title="Entrar"
        action={async (payload) => {
          "use server";

          const actionCookieStore = await cookies();

          const authResult = await Post("/auth/login", JSON.stringify(payload));

          actionCookieStore.set("token", authResult.token);
        }}
        plan={await new LogIn().build()}
      />
      <TextButton action="/signin">Não tem uma conta? Cadastre-se!</TextButton>
    </MyMenu>
  );
}
