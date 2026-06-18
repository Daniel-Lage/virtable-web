import { Field } from "../field";
import { Item } from "../item";
import { TipoCampo, TipoCampoValues } from "../tipo_campo";
import { TipoValor, TipoValorValues } from "../tipo_valor";
import { System } from "./system";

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

  static toField(sheetField: SheetField) {
    switch (sheetField.tipoValor) {
      case TipoValor.INT: {
        return [
          sheetField.nome,
          sheetField.tipoCampo === TipoCampo.SET ? "set:number" : "number",
        ] as Field;
      }
      case TipoValor.STR: {
        return [
          sheetField.nome,
          sheetField.tipoCampo === TipoCampo.SET ? "set:text" : "text",
        ] as Field;
      }
    }
  }

  static fields: Field[] = [
    ["tipoCampo", "enum:TipoCampo"],
    ["tipoValor", "enum:TipoValor"],
    ["nome", "text"],
  ];

  static enums = new Map([
    ["TipoValor", TipoValorValues as string[]],
    ["TipoCampo", TipoCampoValues as string[]],
  ]);

  static getPayload() {
    return {
      sistemaRPG: { id: 0 },
      tipoCampo: "",
      tipoValor: "",
      nome: "",
    };
  }
}
