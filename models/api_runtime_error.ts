export class ApiRuntimeError extends Error {
  // api error as defined by the backend
  error: string;
  message: string;

  constructor(error: string, message: string) {
    super(error);
    this.error = error;
    this.message = message;
  }
}
