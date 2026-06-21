import { Campaign } from "../items/campaign";
import { User } from "../items/user";
import { FormPlan } from "../form_plan";
import { FormPlanBuilder } from "../form_plan_builder";

export class CampaignUser {
  id: number;

  campanha: Campaign;
  usuario: User;

  constructor(id: number, campanha: Campaign, usuario: User) {
    this.id = id;
    this.campanha = campanha;
    this.usuario = usuario;
  }
}

export class AddMember extends FormPlanBuilder {
  async build(): Promise<FormPlan> {
    await this.makeSelectField("campanha", "/campanhas");

    await this.makeSelectField("usuario", "/usuarios");

    return {
      payload: {
        campanha: this.except.get("campanha"),
        usuario: this.except.get("usuario"),
      },
      inputFields: new Map(),
      selectFields: this.selectFields,
    };
  }
}
