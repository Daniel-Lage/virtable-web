export class ApiAuthError extends Error {
  // api auth error as defined by the backend
  error: string;

  constructor(error: string) {
    super(error);
    this.error = error;
  }
}
