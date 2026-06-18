import { Field } from "../field";
import { Item } from "../item";

export class System implements Item {
  id: number;
  nome: string;

  constructor(id: number, nome: string) {
    this.id = id;
    this.nome = nome;
  }

  static fields: Field[] = [["nome", "text"]];

  static getPayload() {
    return {
      nome: "",
    };
  }
}
