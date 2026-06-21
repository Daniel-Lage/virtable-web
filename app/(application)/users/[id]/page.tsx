import { TextButton } from "@/components/text_button";
import { MyMenu } from "@/components/my_menu";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";

export default async function ProfilePage({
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
    <>
      <MyMenu>
        <BackButton action="/home" />

        <TextButton action={`/users/${id}/campaigns`}>
          Campanhas Participadas
        </TextButton>
        <TextButton action={`/users/${id}/my_campaigns`}>
          Campanhas Mestradas
        </TextButton>
      </MyMenu>
    </>
  );
}
