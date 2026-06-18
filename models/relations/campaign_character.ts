import { Field } from "../field";
import { Campaign } from "../items/campaign";
import { Character } from "../items/character";

export class CampaignCharacter {
  id: number;
  campanha: Campaign;
  personagem: Character;

  constructor(id: number, campanha: Campaign, personagem: Character) {
    this.id = id;
    this.campanha = campanha;
    this.personagem = personagem;
  }

  static fields: Field[] = [["personagem", "select:/personagens"]];

  static getPayload() {
    return {
      campanha: { id: 0 },
      personagem: { id: 0 },
    };
  }
}
