import { Get } from "@/server/get";
import { FormPlan } from "./form_plan";
import { Item } from "./item";
import { SelectField } from "./select_field";

export abstract class FormPlanBuilder {
  except: Map<string, Item>;
  token?: string;
  selectFields: Map<string, SelectField> = new Map();

  constructor({
    token,
    except,
  }: { token?: string; except?: Map<string, Item> } = {}) {
    this.except = except ?? new Map();
    this.token = token;
  }

  abstract build(): Promise<FormPlan>;

  async makeSelectField(name: string, endpoint: string): Promise<void> {
    if (!this.except.has(name)) {
      if (this.token == null) {
        throw Error("Token cannot be null at this point");
      }
      this.selectFields.set(name, await Get(endpoint, this.token));
    }
  }
}
