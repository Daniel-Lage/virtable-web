import { MyForm } from "@/components/my_form";
import { cookies } from "next/headers";

import { redirect } from "next/navigation";
import { MyMenu } from "@/components/my_menu";
import { Character, CreateCharacter } from "@/models/items/character";
import { BackButton } from "@/components/back_button";
import { Post } from "@/server/post";
import { FieldValue, SetFieldValue } from "@/models/relations/field_value";

export default async function CreateCharacterPage({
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
  const plan = await new CreateCharacter({
    token,
    except: new Map([["sistemaRPG", { id }]]),
  }).build();

  return (
    <MyMenu>
      <BackButton action={`/systems/${id}/sheet`} />

      <MyForm
        title="Criar Personagem"
        action={async (payload) => {
          "use server";

          const character: Character = await Post(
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
