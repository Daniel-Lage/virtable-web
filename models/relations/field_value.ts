import { Character } from "../items/character";
import { SheetField } from "../items/sheet_field";
import { FormPlan } from "../form_plan";
import { FormPlanBuilder } from "../form_plan_builder";

export class FieldValue {
  id: number;
  campoFicha: SheetField;
  personagem: Character;
  valor: string;

  constructor(
    id: number,
    campoFicha: SheetField,
    personagem: Character,
    valor: string,
  ) {
    this.id = id;
    this.campoFicha = campoFicha;
    this.personagem = personagem;
    this.valor = valor;
  }
}

export class SetFieldValue extends FormPlanBuilder {
  async build(): Promise<FormPlan> {
    return {
      payload: {
        campoFicha: this.except.get("campoFicha"),
        personagem: this.except.get("personagem"),
        valor: null,
      },
      inputFields: new Map([["valor", { type: "text", placeholder: "Valor" }]]),
      selectFields: this.selectFields,
    };
  }
}
