import { MyButton } from "@/components/my_button";
import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { User } from "@/models/items/user";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const cookieStore = await cookies();

  if (cookieStore.get("token")) {
    redirect("/home");
  }

  return (
    <MyMenu>
      <MyForm
        title="Entrar"
        action={async (formData) => {
          "use server";
          const actionCookieStore = await cookies();

          const payload = User.loginPayload;

          formData.forEach((value, key) =>
            Object.defineProperty(payload, key, { value }),
          );

          const authResult = await Post("/auth/login", JSON.stringify(payload));

          actionCookieStore.set("token", authResult.token);
        }}
        fields={User.loginFields}
      />

      <MyButton action="/signin">Não tem uma conta? Cadastre-se!</MyButton>
    </MyMenu>
  );
}
