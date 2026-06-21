import { InputField } from "../input_field";
import { Item } from "../item";
import { TipoCampo, TipoCampoValues } from "../tipo_campo";
import { TipoValor, TipoValorValues, toType } from "../tipo_valor";
import { System } from "./system";
import { FormPlan } from "../form_plan";
import { FormPlanBuilder } from "../form_plan_builder";

export class SheetField implements Item {
  id: number;
  nome: string;

  sistemaRPG: System;
  tipoCampo: TipoCampo;
  tipoValor: TipoValor;

  constructor(
    id: number,
    nome: string,
    tipoValor: TipoValor,
    tipoCampo: TipoCampo,
    sistemaRPG: System,
  ) {
    this.id = id;
    this.nome = nome;
    this.sistemaRPG = sistemaRPG;
    this.tipoCampo = tipoCampo;
    this.tipoValor = tipoValor;
  }

  static toPayload(sheetField: SheetField) {
    return [[String(sheetField.id), null]];
  }

  static toInputField(sheetField: SheetField): InputField {
    return {
      type: toType(sheetField.tipoValor),
      placeholder: sheetField.nome,
      isSet: sheetField.tipoCampo === TipoCampo.SET,
      sheetFieldId: sheetField.id,
    };
  }
}

export class AddSheetField extends FormPlanBuilder {
  async build(): Promise<FormPlan> {
    await this.makeSelectField("sistemaRPG", "/sistemas-rpg");

    this.selectFields.set("tipoCampo", TipoCampoValues);
    this.selectFields.set("tipoValor", TipoValorValues);

    return {
      payload: {
        sistemaRPG: this.except.get("sistemaRPG"),
        tipoCampo: null,
        tipoValor: null,
        nome: null,
      },
      inputFields: new Map([
        ["nome", { type: "text", placeholder: "Nome do campo" }],
      ]),
      selectFields: this.selectFields,
    };
  }
}
