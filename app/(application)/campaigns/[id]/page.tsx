import { TextButton } from "@/components/text_button";
import { MyMenu } from "@/components/my_menu";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";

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

  return (
    <MyMenu>
      <BackButton action="/campaigns" />

      <TextButton action={`/campaigns/${id}/characters`}>
        Personagens
      </TextButton>
      <TextButton action={`/campaigns/${id}/users`}>Membros</TextButton>
    </MyMenu>
  );
}
