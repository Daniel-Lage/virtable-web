import { MyButton } from "@/components/my_button";
import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { System } from "@/models/items/system";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function CreateSystemPage() {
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

      <MyForm
        title="Criar"
        action={async (formData) => {
          "use server";

          const payload = System.getPayload();

          formData.forEach((value, key) =>
            Object.defineProperty(payload, key, { value }),
          );

          const system: System = await Post(
            "/sistemas-rpg",
            JSON.stringify(payload),
            token,
          );

          redirect("/systems/" + system.id);
        }}
        fields={System.fields}
      />
    </MyMenu>
  );
}
