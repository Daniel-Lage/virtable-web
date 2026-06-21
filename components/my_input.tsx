import { InputField } from "@/models/input_field";

export function MyInput({
  name,
  type,
  placeholder,
}: { name: string } & InputField) {
  return (
    <input
      name={JSON.stringify(name)}
      type={type.startsWith("set:") ? type.substring("set:".length) : type}
      placeholder={placeholder.charAt(0).toUpperCase() + placeholder.slice(1)}
      className="border-#e5e7eb rounded-md border pl-2"
    ></input>
  );
}
