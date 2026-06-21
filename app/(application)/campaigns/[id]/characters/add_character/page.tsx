import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { AddCharacter } from "@/models/relations/campaign_character";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";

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
      <BackButton action={`/campaigns/${id}/characters`} />

      <MyForm
        title="Adicionar Personagem"
        action={async (payload) => {
          "use server";

          await Post("/personagens-campanhas", JSON.stringify(payload), token);

          redirect(`/campaigns/${id}/characters`);
        }}
        plan={await new AddCharacter({
          token,
          except: new Map([["campanha", { id }]]),
        }).build()}
      />
    </MyMenu>
  );
}
