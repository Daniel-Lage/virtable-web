import { Field } from "../field";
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

  static signinFields: Field[] = [
    ["nome", "text"],
    ["email", "email"],
    ["senha", "password"],
  ];

  static loginFields: Field[] = [
    ["email", "email"],
    ["senha", "password"],
  ];

  static signinPayload: Object = {
    nome:"",
    email:"",
    senha:""
  }

  static loginPayload: Object = {
    email:"",
    senha:""
  }
}
