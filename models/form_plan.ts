import { InputField } from "./input_field";
import { SelectField } from "./select_field";

export interface FormPlan {
  payload: Record<string, unknown>;
  inputFields: Map<string, InputField>;
  selectFields: Map<string, SelectField>;
}
