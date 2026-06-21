import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { TextButton } from "@/components/text_button";
import { Color } from "@/models/color";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { BackButton } from "@/components/back_button";
import { Modifier } from "@/models/relations/modifier";
import { ItemView } from "@/components/item_view";
import { Plus } from "lucide-react";

export default async function SystemSheetPage({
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

  const modifierList: Modifier[] = await Get(
    `/dados/${id}/modificadores`,
    token,
  );

  return (
    <MyMenu>
      <BackButton action={`/dice/${id}`} />

      <TextButton
        action={`/dice/${id}/modifiers/add_modifier`}
        color={Color.ACTION}
      >
        Adicionar Modificador
      </TextButton>
      {modifierList.map((modifier) => (
        <ItemView
          key={modifier.id}
          title={modifier.campoFicha.nome}
          subtitle={`D${modifier.multiplicador}`}
          icon={<Plus color={Color.PRIMARY} size={30} />}
        />
      ))}
    </MyMenu>
  );
}
