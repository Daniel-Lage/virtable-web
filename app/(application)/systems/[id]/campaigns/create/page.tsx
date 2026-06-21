import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";
import { CreateCampaign } from "@/models/items/campaign";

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
      <BackButton action={`/systems/${id}/campaigns`} />

      <MyForm
        title="Criar Campanha"
        action={async (payload) => {
          "use server";

          await Post("/campanhas", JSON.stringify(payload), token);

          redirect(`/systems/${id}/campaigns`);
        }}
        plan={await new CreateCampaign({
          token,
          except: new Map([["sistemaRPG", { id }]]),
        }).build()}
      />
    </MyMenu>
  );
}
