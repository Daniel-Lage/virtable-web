import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";
import { AddMember } from "@/models/relations/campaign_user";

export default async function CampaignAddMemberPage({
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
      <BackButton action={`/campaigns/${id}/users`} />

      <MyForm
        title="Adicionar Membro"
        action={async (payload) => {
          "use server";

          await Post("/usuarios-campanhas", JSON.stringify(payload), token);

          redirect(`/campaigns/${id}/users`);
        }}
        plan={await new AddMember({
          token,
          except: new Map([["campanha", { id }]]),
        }).build()}
      />
    </MyMenu>
  );
}
