import { MyButton } from "@/components/my_button";
import { MyForm } from "@/components/my_form";
import { MyMenu } from "@/components/my_menu";
import { SheetField } from "@/models/items/sheet_field";
import { Post } from "@/server/post";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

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

  const enumFields = SheetField.fields
    .filter(([_, type]) => type.startsWith("enum:"))
    .map(
      ([name, type]) =>
        [name, SheetField.enums.get(type.substring("enum:".length))] as [
          string,
          string[],
        ],
    );
  const enumMap = new Map(enumFields);

  return (
    <MyMenu>
      <MyButton
        action={"/systems/" + id + "/sheet"}
        className="absolute top-20 left-4"
      >
        Voltar
      </MyButton>

      <MyForm
        title="Adicionar Campo"
        action={async (formData) => {
          "use server";

          const payload = SheetField.getPayload();

          payload.sistemaRPG.id = parseInt(id);
          formData.forEach((value, key) => {
            Object.defineProperty(payload, key, { value });
          });

          await Post("/campos-ficha", JSON.stringify(payload), token);

          redirect("/systems/" + id + "/sheet");
        }}
        fields={SheetField.fields}
        enumMap={enumMap}
      />
    </MyMenu>
  );
}
