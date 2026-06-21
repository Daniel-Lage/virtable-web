import { Campaign } from "../items/campaign";
import { Character } from "../items/character";
import { FormPlan } from "../form_plan";
import { FormPlanBuilder } from "../form_plan_builder";

export class CampaignCharacter {
  id: number;

  campanha: Campaign;
  personagem: Character;

  constructor(id: number, campanha: Campaign, personagem: Character) {
    this.id = id;
    this.campanha = campanha;
    this.personagem = personagem;
  }
}

export class AddCharacter extends FormPlanBuilder {
  async build(): Promise<FormPlan> {
    await this.makeSelectField("campanha", "/campanhas");

    await this.makeSelectField("personagem", "/personagens");

    return {
      payload: {
        campanha: this.except.get("campanha"),
        personagem: this.except.get("personagem"),
      },
      inputFields: new Map(),
      selectFields: this.selectFields,
    };
  }
}
