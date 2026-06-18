import { Field } from "../field";
import { Character } from "./character";
import { SheetField } from "./sheet_field";
import { System } from "./system";
import { User } from "./user";

export class FieldValue {
  id: number;
  campoFicha: SheetField;
  personagem: Character;
  valor: string;

  constructor(
    id: number,
    campoFicha: SheetField,
    personagem: Character,
    valor: string,
  ) {
    this.id = id;
    this.campoFicha = campoFicha;
    this.personagem = personagem;
    this.valor = valor;
  }

  static fields: Field[] = [["valor", "text"]];

  static getPayload() {
    return {
      campoFicha: { id: 0 },
      personagem: { id: 0 },
      valor: "",
    };
  }
}
