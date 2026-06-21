import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { AddSheetField } from "@/models/items/sheet_field";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";

export default async function AddSheetFieldPage({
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
      <BackButton action={`/systems/${id}/sheet`} />

      <MyForm
        title="Adicionar Campo"
        action={async (payload) => {
          "use server";

          await Post("/campos-ficha", JSON.stringify(payload), token);

          redirect(`/systems/${id}/sheet`);
        }}
        plan={await new AddSheetField({
          token,
          except: new Map([["sistemaRPG", { id }]]),
        }).build()}
      />
    </MyMenu>
  );
}
