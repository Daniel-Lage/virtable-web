import { MyForm } from "@/components/my_form";
import { CampaignUser } from "@/models/relations/campaign_user";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { MyButton } from "@/components/my_button";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { Character } from "@/models/items/character";
import { SheetField } from "@/models/items/sheet_field";
import { Get } from "@/server/get";
import { FieldValue } from "@/models/items/field_value";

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

  const sheetFields: SheetField[] = await Get(
    "/sistemas-rpg/" + id + "/campos-ficha",
    token,
  );

  return (
    <MyMenu>
      <MyButton
        action={"/systems/" + id + "/sheet"}
        className="absolute top-20 left-4"
      >
        Voltar
      </MyButton>
      <MyForm
        title="Criar Personagem"
        action={async (formData) => {
          "use server";

          const characterPayload = Character.getPayload();

          const fieldValuesPayloads: {
            campoFicha: { id: number };
            personagem: { id: number };
            valor: string;
          }[] = [];

          characterPayload.sistemaRPG.id = parseInt(id);

          formData.forEach((value, key) => {
            const sheetField = sheetFields.find(
              (sheetField) => sheetField.nome === key,
            );

            if (sheetField != null) {
              if (typeof value === "string") {
                const fieldValuePayload = FieldValue.getPayload();
                fieldValuePayload.valor = value;
                fieldValuePayload.campoFicha.id = sheetField.id;
                fieldValuesPayloads.push(fieldValuePayload);
              }
            } else {
              Object.defineProperty(characterPayload, key, { value });
            }
          });

          const character: Character = await Post(
            "/personagens",
            JSON.stringify(characterPayload),
            token,
          );

          if (character != null) {
            for (const fieldValuePayload of fieldValuesPayloads) {
              fieldValuePayload.personagem.id = character.id;

              const fieldValue: FieldValue = await Post(
                "/valores-campo",
                JSON.stringify(fieldValuePayload),
                token,
              );
            }
          }

          redirect("/characters/" + character.id);
        }}
        fields={[
          ...Character.fields,
          ...sheetFields.map((value) => SheetField.toField(value)),
        ]}
      />
    </MyMenu>
  );
}
