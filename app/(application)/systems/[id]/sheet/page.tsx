import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { TextButton } from "@/components/text_button";
import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { SheetField } from "@/models/items/sheet_field";
import { BackButton } from "@/components/back_button";
import { TipoValor } from "@/models/tipo_valor";
import { Color } from "@/models/color";
import { ItemView } from "@/components/item_view";
import { Hash, PencilLine } from "lucide-react";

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

  const sheetFieldList: SheetField[] = await Get(
    `/sistemas-rpg/${id}/campos-ficha`,
    token,
  );

  return (
    <MyMenu>
      <BackButton action={`/systems/${id}`} />

      <TextButton
        action={`/systems/${id}/sheet/add_field`}
        color={Color.ACTION}
      >
        Adicionar Campo
      </TextButton>
      {sheetFieldList.map((sheetField) => (
        <ItemView
          key={sheetField.id}
          title={sheetField.nome}
          icon={
            sheetField.tipoValor === TipoValor.INT ? (
              <Hash color={Color.PRIMARY} size={30} />
            ) : (
              <PencilLine color={Color.PRIMARY} size={30} />
            )
          }
        />
      ))}
    </MyMenu>
  );
}
