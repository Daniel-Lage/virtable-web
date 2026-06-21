import { Item } from "@/models/item";

export function MySelect({
  name,
  from,
}: {
  name: string;
  from: Item[] | string[];
}) {
  return (
    <select
      key={name}
      name={name}
      className="border-#e5e7eb rounded-md border pr-2"
    >
      {from.map((item) =>
        typeof item === "string" ? (
          <option key={item} value={JSON.stringify(item)}>
            {item}
          </option>
        ) : (
          <option key={item.id} value={JSON.stringify({ id: item.id })}>
            {item?.nome}
          </option>
        ),
      )}
    </select>
  );
}
