import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { User } from "@/models/items/user";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function SigninPage() {
  const cookieStore = await cookies();

  if (cookieStore.get("token")) {
    redirect("/home");
  }

  return (
    <MyMenu>
      <MyForm
        title="Cadastrar"
        action={async (formData) => {
          "use server";
          const actionCookieStore = await cookies();

          const payload = User.signinPayload;

          formData.forEach((value, key) =>
            Object.defineProperty(payload, key, { value }),
          );

          const authResult = await Post(
            "/auth/cadastro",
            JSON.stringify(payload),
          );

          actionCookieStore.set("token", authResult.token);
        }}
        fields={User.signinFields}
      />
    </MyMenu>
  );
}
