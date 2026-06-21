export class ApiFieldError extends Error {
  // api error as defined by the backend
  error: string;
  fields: Map<string, string[]>;

  constructor(error: string, fields: Map<string, string[]>) {
    super(error);
    this.error = error;
    this.fields = fields;
  }
}
