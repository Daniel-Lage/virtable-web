import { Get } from "@/server/get";
import { Item } from "../item";
import { InputField } from "../input_field";
import { System } from "./system";
import { User } from "./user";
import { FormPlan } from "../form_plan";
import { FormPlanBuilder } from "../form_plan_builder";
import { SheetField } from "./sheet_field";

export class Character implements Item {
  id: number;
  nome: string;

  sistemaRPG: System;
  criador: User; // definido pelo token

  constructor(
    id: number,
    nome: string,

    sistemaRPG: System,
    criador: User,
  ) {
    this.id = id;
    this.nome = nome;
    this.sistemaRPG = sistemaRPG;
    this.criador = criador;
  }
}

export class CreateCharacter extends FormPlanBuilder {
  async build(): Promise<FormPlan> {
    const sistemaRPG = this.except.get("sistemaRPG");

    if (sistemaRPG == null) {
      throw Error("sistemaRPG deve ser definido ao criar personagem");
    }

    const sheetFields: SheetField[] = await Get(
      `/sistemas-rpg/${sistemaRPG.id}/campos-ficha`,
      this.token,
    );

    return {
      payload: Object.fromEntries([
        ["sistemaRPG", sistemaRPG],
        ["nome", null],
        ...sheetFields.map((sheetField) => SheetField.toPayload(sheetField)),
      ]),
      inputFields: new Map<string, InputField>([
        ["nome", { type: "text", placeholder: "Nome do personagem" }],
        ...sheetFields.map(
          (sheetField) =>
            [
              String(sheetField.id),
              SheetField.toInputField(sheetField),
            ] as const,
        ),
      ]),
      selectFields: this.selectFields,
    };
  }
}
