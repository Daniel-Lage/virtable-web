import { FormPlan } from "../form_plan";
import { FormPlanBuilder } from "../form_plan_builder";
import { Item } from "../item";

export class User implements Item {
  id: number;
  nome: string;
  email: string;
  senha: string;

  constructor(id: number, nome: string, email: string, senha: string) {
    this.id = id;
    this.nome = nome;
    this.email = email;
    this.senha = senha;
  }
}

export class CreateUser extends FormPlanBuilder {
  async build(): Promise<FormPlan> {
    return {
      payload: {
        nome: null,
        email: null,
        senha: null,
      },
      inputFields: new Map([
        ["nome", { type: "text", placeholder: "Nome" }],
        ["email", { type: "email", placeholder: "Email" }],
        ["senha", { type: "password", placeholder: "Senha" }],
      ]),
      selectFields: new Map(),
    };
  }
}

export class LogIn extends FormPlanBuilder {
  async build(): Promise<FormPlan> {
    return {
      payload: {
        email: null,
        senha: null,
      },
      inputFields: new Map([
        ["email", { type: "email", placeholder: "Email" }],
        ["senha", { type: "password", placeholder: "Senha" }],
      ]),
      selectFields: new Map(),
    };
  }
}
