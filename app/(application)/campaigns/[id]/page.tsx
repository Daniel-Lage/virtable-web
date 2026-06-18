import { MyButton } from "@/components/my_button";
import { MyMenu } from "@/components/my_menu";
import { Campaign } from "@/models/items/campaign";
import { Delete } from "@/server/delete";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function CampaignPage({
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

  const campaign: Campaign = await Get("/campanhas/" + id, token);

  return (
    <MyMenu>
      <MyButton action={"/campaigns"} className="absolute top-20 left-4">
        Voltar
      </MyButton>

      <MyButton action={"/campaigns/" + id + "/characters"}>
        Personagens
      </MyButton>
      <MyButton action={"/campaigns/" + id + "/users"}>Membros</MyButton>
    </MyMenu>
  );
}
