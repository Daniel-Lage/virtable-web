import { Field } from "../field";
import { Item } from "../item";
import { System } from "./system";
import { User } from "./user";

export class Character implements Item {
  id: number;
  nome: string;
  sistemaRPG: System;
  criador: User;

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

  static fields: Field[] = [["nome", "text"]];

  static getPayload() {
    return {
      sistemaRPG: { id: 0 },
      nome: "",
    };
  }
}
