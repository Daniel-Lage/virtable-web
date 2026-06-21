import { TextButton } from "@/components/text_button";
import { MyMenu } from "@/components/my_menu";
import { Color } from "@/models/color";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (token == null) {
    redirect("/login");
  }

  return (
    <>
      <MyMenu>
        <TextButton action="/profile/campaigns">
          Campanhas Participadas
        </TextButton>
        <TextButton action="/profile/my_campaigns">
          Campanhas Mestradas
        </TextButton>
        <TextButton
          action={async () => {
            "use server";
            const cookieStore = await cookies();
            cookieStore.delete("token");
            redirect("/login");
          }}
          color={Color.WARNING}
        >
          Sair da Conta
        </TextButton>
      </MyMenu>
    </>
  );
}
