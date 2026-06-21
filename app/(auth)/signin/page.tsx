import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { CreateUser } from "@/models/items/user";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function SigninPage() {
  const cookieStore = await cookies();

  if (cookieStore.get("token")) {
    redirect("/profile");
  }

  return (
    <MyMenu>
      <MyForm
        title="Cadastrar"
        action={async (payload) => {
          "use server";

          const actionCookieStore = await cookies();

          const authResult = await Post(
            "/auth/cadastro",
            JSON.stringify(payload),
          );

          actionCookieStore.set("token", authResult.token);
        }}
        plan={await new CreateUser().build()}
      />
    </MyMenu>
  );
}
