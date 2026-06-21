import { Get } from "@/server/get";
import { SelectField } from "../select_field";
import { FormPlan } from "../form_plan";
import { FormPlanBuilder } from "../form_plan_builder";
import { SheetField } from "../items/sheet_field";
import { Dice } from "../items/dice";
import { TipoValor } from "../tipo_valor";

export class Modifier {
  id: number;
  multiplicador: number;

  campoFicha: SheetField;
  dado: Dice;

  constructor(
    id: number,
    multiplicador: number,
    campoFicha: SheetField,
    dado: Dice,
  ) {
    this.id = id;
    this.multiplicador = multiplicador;
    this.campoFicha = campoFicha;
    this.dado = dado;
  }
}

export class AddModifier extends FormPlanBuilder {
  async build(): Promise<FormPlan> {
    const fields = new Map<string, SelectField>();

    if (this.token != null && !this.except.has("campoFicha")) {
      const sheetFields: SheetField[] = await Get("/campos-ficha", this.token);

      fields.set(
        "campoFicha",
        sheetFields.filter(
          (sheetField) => sheetField.tipoValor === TipoValor.INT,
        ),
      );
    }

    await this.makeSelectField("dado", "/dados");

    return {
      payload: {
        campoFicha: this.except.get("campoFicha"),
        dado: this.except.get("dado"),
        multiplicador: null,
      },
      inputFields: new Map([
        ["multiplicador", { type: "number", placeholder: "Multiplicador" }],
      ]),
      selectFields: fields,
    };
  }
}
