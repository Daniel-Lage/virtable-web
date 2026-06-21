"use client";

import { FormPlan } from "@/models/form_plan";
import { TextButton } from "./text_button";
import { Color } from "@/models/color";

export function MyForm({
  title,
  action,
  plan,
}: {
  title: string;
  action: (payload: Record<string, unknown>) => Promise<void>;
  plan: FormPlan;
}) {
  return (
    <form
      action={(formData) => {
        const payload: Record<string, unknown> = { ...plan.payload };

        formData.forEach((value, key) => {
          if (typeof value !== "string") {
            return;
          }

          // caso seja um campo de seleção de item, o valor é o id do item selecionado, e não o valor em si
          const selectField = plan.selectFields.get(key);
          if (selectField != null) {
            if (selectField.length > 0) {
              const firstOption = selectField[0];
              if (typeof firstOption !== "string") {
                payload[key] = { id: value };
                return;
              }
            }
          }

          payload[key] = value;
        });

        void action(payload);
      }}
      className="border-#e5e7eb flex flex-col gap-2 rounded-md border p-4"
    >
      {Array.from(plan.inputFields.entries()).map(([key, value]) => (
        <input
          required
          key={key}
          name={key}
          type={value.type}
          placeholder={
            value.placeholder.charAt(0).toUpperCase() +
            value.placeholder.slice(1)
          }
          className="border-#e5e7eb rounded-md border pl-2"
        ></input>
      ))}

      {Array.from(plan.selectFields.entries()).map(([key, value]) => (
        <select
          required
          key={key}
          name={key}
          className="border-#e5e7eb rounded-md border p-1"
        >
          {value.map((item) =>
            typeof item === "string" ? (
              <option key={item} value={item}>
                {item}
              </option>
            ) : (
              <option key={item.id} value={item.id}>
                {item?.nome}
              </option>
            ),
          )}
        </select>
      ))}

      <TextButton color={Color.ACTION}>{title}</TextButton>
    </form>
  );
}
