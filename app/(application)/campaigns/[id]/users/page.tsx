import { CampaignUser } from "@/models/relations/campaign_user";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { TextButton } from "@/components/text_button";
import { Color } from "@/models/color";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { BackButton } from "@/components/back_button";
import { ItemView } from "@/components/item_view";
import { UserRound } from "lucide-react";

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

  const userList: CampaignUser[] = await Get(
    `/campanhas/${id}/usuarios`,
    token,
  );

  return (
    <MyMenu>
      <BackButton action={`/campaigns/${id}`} />

      <TextButton
        action={`/campaigns/${id}/users/add_member`}
        color={Color.ACTION}
      >
        Adicionar Membro
      </TextButton>

      {userList?.map((user) => (
        <TextButton key={user.id} action={`/campaigns/${user.usuario.id}`}>
          <ItemView
            title={user.usuario.nome}
            icon={<UserRound color={Color.PRIMARY} size={30} />}
          />
        </TextButton>
      ))}
    </MyMenu>
  );
}
