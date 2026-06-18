import { Campaign } from "@/models/items/campaign";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { MyButton } from "@/components/my_button";
import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";

export default async function CampaignListPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const campaignList: Campaign[] = await Get("/campanhas", token);

  return (
    <MyMenu>
      <MyButton action={"/home"} className="absolute top-20 left-4">
        Voltar
      </MyButton>

      <MyButton
        action={"/campaigns/create"}
        className="border-green-500 text-green-500 hover:bg-green-950"
      >
        Criar
      </MyButton>

      {campaignList.map((value) => (
        <MyButton key={value.id} action={"/campaigns/" + value.id}>
          <div>{value.nome}</div>
        </MyButton>
      ))}
    </MyMenu>
  );
}
