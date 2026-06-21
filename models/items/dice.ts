import { Item } from "../item";
import { FormPlan } from "../form_plan";
import { FormPlanBuilder } from "../form_plan_builder";
import { System } from "./system";

export class Dice implements Item {
  id: number;
  nome: string;
  limite: number;

  sistemaRPG: System;

  constructor(id: number, nome: string, limite: number, sistemaRPG: System) {
    this.id = id;
    this.nome = nome;
    this.limite = limite;

    this.sistemaRPG = sistemaRPG;
  }
}

export class CreateDice extends FormPlanBuilder {
  async build(): Promise<FormPlan> {
    await this.makeSelectField("sistemaRPG", "/sistemas-rpg");

    return {
      payload: {
        sistemaRPG: this.except.get("sistemaRPG"),
        nome: null,
        limite: null,
      },
      inputFields: new Map([
        ["nome", { type: "text", placeholder: "Nome" }],
        ["limite", { type: "number", placeholder: "Limite" }],
      ]),
      selectFields: this.selectFields,
    };
  }
}
