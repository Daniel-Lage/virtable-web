import { MyButton } from "@/components/my_button";
import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { Character } from "@/models/items/character";
import { FieldValue } from "@/models/items/field_value";
import { SheetField } from "@/models/items/sheet_field";
import { Get } from "@/server/get";
import { Put } from "@/server/put";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function UpdateCharacterPage({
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

  const selectFields = Character.fields
    .filter(([_, type]) => type.startsWith("select:"))
    .map(
      async ([name, type]) =>
        [
          name,
          (await Get(type.substring("select:".length), token)) as Character[],
        ] as [string, Character[]],
    );

  const tables: [string, Character[]][] = await Promise.all(selectFields);
  const tableMap = new Map(tables);

  const fieldValues: FieldValue[] = await Get(
    "/personagens/" + id + "/valores-campo",
    token,
  );

  const character: Character = await Get("/personagens/" + id, token);

  const sheetFields = fieldValues.map((value) => value.campoFicha);

  return (
    <MyMenu>
      <MyButton action={"/characters/" + id} className="absolute top-20 left-4">
        Voltar
      </MyButton>
      <MyForm
        title="Atualizar"
        action={async (formData) => {
          "use server";

          const characterPayload = Character.getPayload();

          const fieldValueResults: Promise<any>[] = [];

          formData.forEach((value, key) => {
            const fieldValue = fieldValues.find(
              (fieldValue) => fieldValue.campoFicha.nome === key,
            );

            if (fieldValue != null) {
              if (typeof value === "string") {
                const fieldValuePayload = FieldValue.getPayload();
                fieldValuePayload.campoFicha.id = fieldValue.campoFicha.id;
                fieldValuePayload.personagem.id = parseInt(id);
                fieldValuePayload.valor = value;

                fieldValueResults.push(
                  Put(
                    "/valores-campo/" + fieldValue.id,
                    JSON.stringify(fieldValuePayload),
                    token,
                  ),
                );
              }
            } else {
              Object.defineProperty(characterPayload, key, { value });
            }
          });

          characterPayload.sistemaRPG.id = character.sistemaRPG.id;

          await Put(
            "/personagens/" + id,
            JSON.stringify(characterPayload),
            token,
          );

          await Promise.all(fieldValueResults);

          redirect("/characters/" + id);
        }}
        fields={[
          ...Character.fields,
          ...sheetFields.map((value) => SheetField.toField(value)),
        ]}
        tableMap={tableMap}
      />
    </MyMenu>
  );
}
