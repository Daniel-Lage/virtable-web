import { MyButton } from "@/components/my_button";
import { MyMenu } from "@/components/my_menu";
import { Character } from "@/models/items/character";
import { FieldValue } from "@/models/items/field_value";
import { Delete } from "@/server/delete";
import { Get } from "@/server/get";
import { cookies } from "next/headers";

import { redirect } from "next/navigation";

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
    "/personagens/" + id + "/valores-campo",
    token,
  );

  return (
    <MyMenu>
      <MyButton action={"/characters"} className="absolute top-20 left-4">
        Voltar
      </MyButton>

      {fieldValues.map((value) => (
        <div key={value.id}>
          {value.campoFicha.nome}: {value.valor}
        </div>
      ))}
    </MyMenu>
  );
}
