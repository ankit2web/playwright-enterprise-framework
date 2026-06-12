import { APIRequestContext } from '@playwright/test';

export class ApiHelper {
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async get(endpoint: string) {
    const response = await this.request.get(endpoint);
    return {
      status: response.status(),
      body: await response.json(),
      headers: response.headers()
    };
  }

  async post(endpoint: string, payload: any) {
    const response = await this.request.post(endpoint, { data: payload });
    return {
      status: response.status(),
      body: await response.json(),
      headers: response.headers()
    };
  }

  async delete(endpoint: string) {
    const response = await this.request.delete(endpoint);
    return {
      status: response.status(),
      body: await response.json(),
      headers: response.headers()
    };
  }
}
