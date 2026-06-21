export type InputField = {
  type: string;
  placeholder: string;
  isSet?: boolean; // Indica se o campo é um conjunto de valores (set)
  sheetFieldId?: number; // Indica se o campo é um campo de ficha, e qual é o ID do campo de ficha correspondente
};
