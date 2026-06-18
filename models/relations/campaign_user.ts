import { Field } from "../field";
import { Campaign } from "../items/campaign";
import { User } from "../items/user";

export class CampaignUser {
  id: number;
  campanha: Campaign;
  usuario: User;

  constructor(id: number, campanha: Campaign, usuario: User) {
    this.id = id;
    this.campanha = campanha;
    this.usuario = usuario;
  }

  static fields: Field[] = [["usuario", "select:/usuarios"]];

  static getPayload() {
    return {
      campanha: { id: 0 },
      usuario: { id: 0 },
    };
  }
}
