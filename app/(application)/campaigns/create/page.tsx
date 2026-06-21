import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { Campaign, CreateCampaign } from "@/models/items/campaign";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function CreateCampaignPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  return (
    <MyMenu>
      <MyForm
        title="Criar Campanha"
        action={async (payload) => {
          "use server";

          const campaign: Campaign = await Post(
            "/campanhas",
            JSON.stringify(payload),
            token,
          );

          redirect(`/campaigns/${campaign.id}`);
        }}
        plan={await new CreateCampaign({ token }).build()}
      />
    </MyMenu>
  );
}
