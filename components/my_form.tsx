import { Field } from "@/models/field";
import { Item } from "@/models/item";
import { MyButton } from "./my_button";

export async function MyForm({
  title,
  action,
  fields,
  tableMap,
  enumMap,
}: {
  title: string;
  action: (formData: FormData) => void | Promise<void>;
  fields: Field[];
  tableMap?: Map<string, Item[]>;
  enumMap?: Map<string, string[]>;
}) {
  return (
    <form
      action={action}
      className="flex flex-col border-gray-200 p-4 rounded-md border gap-2"
    >
      {fields.map(([name, type]) => {
        if (tableMap?.get(name) != null) {
          return (
            <select
              key={name}
              name={name}
              className="border-gray-200 border rounded-md pr-2"
            >
              {tableMap.get(name)!.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.nome}
                </option>
              ))}
            </select>
          );
        }

        if (enumMap?.get(name) != null) {
          return (
            <select
              key={name}
              name={name}
              className="border-gray-200 border rounded-md pr-2"
            >
              {enumMap.get(name)!.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          );
        }

        return (
          <input
            key={name}
            name={name}
            type={type}
            placeholder={name}
            className="border-gray-200 border rounded-md pl-2"
          ></input>
        );
      })}
      <MyButton className="border-green-500 text-green-500 hover:bg-green-950">
        {title}
      </MyButton>
    </form>
  );
}
