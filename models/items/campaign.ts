import { Field } from "../field";
import { Item } from "../item";
import { System } from "./system";
import { User } from "./user";

export class Campaign implements Item {
  id: number;
  nome: string;
  conteudo: string;
  sistemaRPG: System;
  mestre: User;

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

  static fields: Field[] = [
    ["sistemaRPG", "select:/sistemas-rpg"],
    ["nome", "text"],
  ];

  static getPayload() {
    return {
      sistemaRPG: { id: 0 },
      nome: "",
      conteudo: "",
    };
  }
}
