import { CampaignUser } from "@/models/relations/campaign_user";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { MyButton } from "@/components/my_button";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";

export default async function CampaignUserListPage({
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

  const user: CampaignUser[] = await Get(
    "/campanhas/" + id + "/usuarios",
    token,
  );

  return (
    <MyMenu>
      <MyButton action={"/campaigns/" + id} className="absolute top-20 left-4">
        Voltar
      </MyButton>
      <MyButton
        action={"/campaigns/" + id + "/users/create"}
        className="border-green-500 text-green-500 hover:bg-green-950"
      >
        Adicionar Membro
      </MyButton>

      {user?.map((value) => (
        <MyButton key={value.id} action={"/users/" + value.usuario.id}>
          <div>{value.usuario.nome}</div>
        </MyButton>
      ))}
    </MyMenu>
  );
}
