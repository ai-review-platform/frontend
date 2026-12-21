export class HttpError extends Error {
  readonly status: number;
  readonly data: unknown;

  constructor(status: number, message: string, data?: unknown) {
    super(message);

    this.name = 'HttpError';
    this.status = status;
    this.data = data;
  }
  get code(): string | undefined {
    if (
      typeof this.data === 'object' &&
      this.data !== null &&
      'code' in this.data &&
      typeof this.data.code === 'string'
    ) {
      return this.data.code;
    }

    return undefined;
  }
}
