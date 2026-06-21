import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";
import { CreateDice } from "@/models/items/dice";

export default async function CampaignAddCharacterPage({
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
      <BackButton action={`/systems/${id}/dice`} />

      <MyForm
        title="Criar Dado"
        action={async (payload) => {
          "use server";

          await Post("/dados", JSON.stringify(payload), token);

          redirect(`/systems/${id}/dice`);
        }}
        plan={await new CreateDice({
          token,
          except: new Map([["sistemaRPG", { id }]]),
        }).build()}
      />
    </MyMenu>
  );
}
