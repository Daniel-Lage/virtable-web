import { FormPlan } from "../form_plan";
import { FormPlanBuilder } from "../form_plan_builder";
import { Item } from "../item";

export class System implements Item {
  id: number;
  nome: string;

  constructor(id: number, nome: string) {
    this.id = id;
    this.nome = nome;
  }
}

export class CreateSystem extends FormPlanBuilder {
  async build(): Promise<FormPlan> {
    return {
      payload: {
        nome: null,
      },
      inputFields: new Map([["nome", { type: "text", placeholder: "Nome" }]]),
      selectFields: new Map(),
    };
  }
}
