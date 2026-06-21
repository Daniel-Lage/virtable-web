export enum TipoValor {
  STR = "STR",
  INT = "INT",
}

export function toType(tipoValor: TipoValor): string {
  switch (tipoValor) {
    case TipoValor.STR:
      return "text";
    case TipoValor.INT:
      return "number";
  }
}

export const TipoValorValues = Object.values(TipoValor);
