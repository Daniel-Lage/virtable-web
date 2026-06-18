import { MyButton } from "@/components/my_button";
import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { System } from "@/models/items/system";
import { User } from "@/models/items/user";
import { Put } from "@/server/put";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function UpdateSystemPage({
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
      <MyButton action={"/systems/" + id} className="absolute top-20 left-4">
        Voltar
      </MyButton>

      <MyForm
        title="Atualizar"
        action={async (formData) => {
          "use server";

          const payload = System.getPayload();

          formData.forEach((value, key) =>
            Object.defineProperty(payload, key, { value }),
          );

          await Put("/sistemas-rpg/" + id, JSON.stringify(payload), token);

          redirect("/systems/" + id);
        }}
        fields={System.fields}
      />
    </MyMenu>
  );
}
