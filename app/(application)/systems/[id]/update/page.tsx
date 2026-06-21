import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { CreateSystem } from "@/models/items/system";
import { Put } from "@/server/put";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";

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
      <BackButton action={`/systems/${id}`} />

      <MyForm
        title="Atualizar"
        action={async (payload) => {
          "use server";

          await Put(`/sistemas-rpg/${id}`, JSON.stringify(payload), token);

          redirect(`/systems/${id}`);
        }}
        plan={await new CreateSystem().build()}
      />
    </MyMenu>
  );
}
