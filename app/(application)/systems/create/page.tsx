import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { CreateSystem, System } from "@/models/items/system";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";

export default async function CreateSystemPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  return (
    <MyMenu>
      <BackButton action="/systems" />

      <MyForm
        title="Criar Sistema RPG"
        action={async (payload) => {
          "use server";

          const system: System = await Post(
            "/sistemas-rpg",
            JSON.stringify(payload),
            token,
          );

          redirect(`/systems/${system.id}`);
        }}
        plan={await new CreateSystem().build()}
      />
    </MyMenu>
  );
}
