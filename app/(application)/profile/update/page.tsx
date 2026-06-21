import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { Put } from "@/server/put";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";
import { CreateUser } from "@/models/items/user";

export default async function UpdateProfilePage({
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
      <BackButton action="/eu" />

      <MyForm
        title="Atualizar"
        action={async (payload) => {
          "use server";

          await Put(`/campanhas/${id}`, JSON.stringify(payload), token);

          redirect(`/campaigns/${id}`);
        }}
        plan={await new CreateUser().build()}
      />
    </MyMenu>
  );
}
