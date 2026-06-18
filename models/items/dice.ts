import { Field } from "../field";
import { Item } from "../item";

export class Dice implements Item {
  id: number;
  nome: string;
  limit: number;

  constructor(id: number, nome: string, limit: number) {
    this.id = id;
    this.nome = nome;
    this.limit = limit;
  }

  static fields: Field[] = [
    ["nome", "text"],
    ["limit", "number"],
  ];

  static getPayload() {
    return {
      sistemaRPG: { id: 0 },
      nome: "",
      limit: 0,
    };
  }
}
