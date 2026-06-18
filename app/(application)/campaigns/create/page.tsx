import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { Campaign } from "@/models/items/campaign";
import { Get } from "@/server/get";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function CreateCampaignPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  const selectFields = Campaign.fields
    .filter(([_, type]) => type.startsWith("select:"))
    .map(
      async ([name, type]) =>
        [
          name,
          (await Get(type.substring("select:".length), token)) as Campaign[],
        ] as [string, Campaign[]],
    );

  const tables: [string, Campaign[]][] = await Promise.all(selectFields);
  const tableMap = new Map(tables);

  return (
    <MyMenu>
      <MyForm
        title="Criar"
        action={async (formData) => {
          "use server";

          const payload = Campaign.getPayload();

          formData.forEach((value, key) => {
            if (tableMap.get(key) != null) {
              Object.defineProperty(payload, key, { value: { id: value } });
            } else {
              Object.defineProperty(payload, key, { value });
            }
          });

          const campaign: Campaign = await Post(
            "/campanhas",
            JSON.stringify(payload),
            token,
          );

          redirect("/campaigns/" + campaign.id);
        }}
        fields={Campaign.fields}
        tableMap={tableMap}
      />
    </MyMenu>
  );
}
