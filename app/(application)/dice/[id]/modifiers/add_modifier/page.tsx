import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";
import { AddModifier } from "@/models/relations/modifier";

export default async function AddModifierPage({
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
      <BackButton action={`/dice/${id}/modifiers`} />

      <MyForm
        title="Adicionar Modificador"
        action={async (payload) => {
          "use server";

          await Post("/modificadores", JSON.stringify(payload), token);

          redirect(`/dice/${id}/modifiers`);
        }}
        plan={await new AddModifier({
          token,
          except: new Map([["dado", { id }]]),
        }).build()}
      />
    </MyMenu>
  );
}
