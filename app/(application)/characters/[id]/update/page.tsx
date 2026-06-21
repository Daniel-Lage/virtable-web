import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { Character, CreateCharacter } from "@/models/items/character";
import { Get } from "@/server/get";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BackButton } from "@/components/back_button";
import { Put } from "@/server/put";
import { FieldValue, SetFieldValue } from "@/models/relations/field_value";
import { Post } from "@/server/post";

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
  const character: Character = await Get(`/personagens/${id}`, token);

  const plan = await new CreateCharacter({
    token,
    except: new Map([["sistemaRPG", { id: character.sistemaRPG.id }]]),
  }).build();

  return (
    <MyMenu>
      <BackButton action={`/characters/${id}`} />

      <MyForm
        title="Atualizar"
        action={async (payload) => {
          "use server";

          "use server";

          const character: Character = await Put(
            `/personagens`,
            JSON.stringify(payload),
            token,
          );

          const entries = Object.entries(payload);

          const fieldValuesPromises: Promise<FieldValue>[] = [];

          for (const [key, value] of entries) {
            const inputField = plan.inputFields.get(key);
            if (inputField != null) {
              if (inputField.sheetFieldId != null) {
                const { payload: fieldValuePayload } = await new SetFieldValue({
                  except: new Map([
                    ["campoFicha", { id: inputField.sheetFieldId }],
                    ["personagem", { id: character.id }],
                  ]),
                }).build();

                fieldValuePayload["valor"] = String(value);

                fieldValuesPromises.push(
                  Post(
                    "/valores-campo",
                    JSON.stringify(fieldValuePayload),
                    token,
                  ),
                );
              }
            }
          }

          await Promise.all(fieldValuesPromises);

          redirect(`/characters/${character.id}`);
        }}
        plan={plan}
      />
    </MyMenu>
  );
}
