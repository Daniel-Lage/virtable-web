import { Item } from "../item";
import { System } from "./system";
import { User } from "./user";
import { FormPlan } from "../form_plan";
import { FormPlanBuilder } from "../form_plan_builder";

export class Campaign implements Item {
  id: number;
  nome: string;
  conteudo: string;

  sistemaRPG: System;
  mestre: User; // definido pelo token

  constructor(
    id: number,
    nome: string,
    conteudo: string,
    sistemaRPG: System,
    mestre: User,
  ) {
    this.id = id;
    this.nome = nome;
    this.conteudo = conteudo;
    this.sistemaRPG = sistemaRPG;
    this.mestre = mestre;
  }
}

export class CreateCampaign extends FormPlanBuilder {
  async build(): Promise<FormPlan> {
    await this.makeSelectField("sistemaRPG", "/sistemas-rpg");

    return {
      payload: {
        sistemaRPG: this.except.get("sistemaRPG"),
        nome: null,
        conteudo: "", // vazio por padrão, será preenchido pelo mestre depois da criação
      },
      inputFields: new Map([
        ["nome", { type: "text", placeholder: "Nome da campanha" }],
      ]),
      selectFields: this.selectFields,
    };
  }
}
