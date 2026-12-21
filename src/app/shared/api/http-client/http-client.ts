import { HttpError } from './http-error';
const BASE_URL = '/api';

class HTTPClient {
  private readonly baseUrl: string;
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }
  private async parseResponse(response: Response): Promise<unknown> {
    const text = await response.text();

    if (!text) {
      return undefined;
    }

    try {
      return JSON.parse(text) as unknown;
    } catch {
      return text;
    }
  }
  private async request<T>(path: string, options: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      credentials: 'include',
    });

    const data = await this.parseResponse(response);

    if (!response.ok) {
      throw new HttpError(response.status, response.statusText, data);
    }

    return data as T;
  }
  get<T>(path: string): Promise<T> {
    return this.request<T>(path, {
      method: 'GET',
    });
  }
  post<T>(path: string, payload: unknown): Promise<T> {
    return this.request<T>(path, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  }
}
export const httpClient = new HTTPClient(BASE_URL);
