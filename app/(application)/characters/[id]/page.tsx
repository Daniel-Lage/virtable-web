import { MyMenu } from "@/components/my_menu";
import { FieldValue } from "@/models/relations/field_value";
import { Get } from "@/server/get";
import { cookies } from "next/headers";

import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";
import { ItemView } from "@/components/item_view";
import { TipoValor } from "@/models/tipo_valor";
import { Hash, PencilLine } from "lucide-react";
import { Color } from "@/models/color";

export default async function CharacterPage({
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

  const fieldValues: FieldValue[] = await Get(
    `/personagens/${id}/valores-campo`,
    token,
  );

  return (
    <MyMenu>
      <BackButton action="/characters" />

      {fieldValues.map((fieldValue) => (
        <ItemView
          key={fieldValue.id}
          title={fieldValue.valor}
          subtitle={fieldValue.campoFicha.nome}
          icon={
            fieldValue.campoFicha.tipoValor === TipoValor.INT ? (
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
