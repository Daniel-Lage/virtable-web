import { MyForm } from "@/components/my_form";
import { Item } from "@/models/item";
import { Campaign } from "@/models/items/campaign";
import { CampaignUser } from "@/models/relations/campaign_user";
import { Get } from "@/server/get";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { MyButton } from "@/components/my_button";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";

export default async function CreateCampaignUserPage({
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

  const selectFields = CampaignUser.fields
    .filter(([_, type]) => type.startsWith("select:"))
    .map(
      async ([name, type]) =>
        [
          name,
          (await Get(type.substring("select:".length), token)) as Campaign[],
        ] as [string, Campaign[]],
    );

  const tables: [string, Item[]][] = await Promise.all(selectFields);
  const tableMap = new Map(tables);

  return (
    <MyMenu>
      <MyButton
        action={"/campaigns/" + id + "/users"}
        className="absolute top-20 left-4"
      >
        Voltar
      </MyButton>
      <MyForm
        title="Adicionar Membro"
        action={async (formData) => {
          "use server";

          const payload = CampaignUser.getPayload();

          payload.campanha.id = parseInt(id);

          formData.forEach((value, key) => {
            if (tableMap.get(key) != null) {
              Object.defineProperty(payload, key, { value: { id: value } });
            } else {
              Object.defineProperty(payload, key, { value });
            }
          });

          await Post("/usuarios-campanhas", JSON.stringify(payload), token);

          redirect("/campaigns/" + id + "/users");
        }}
        fields={CampaignUser.fields}
        tableMap={tableMap}
      />
    </MyMenu>
  );
}
