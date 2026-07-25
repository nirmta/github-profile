import { Injectable } from '@nestjs/common';
import { RequestMethod } from '@/shared/consts/request.conts';

export interface RequestConfig {
  url: string;
  method?: RequestMethod;
  headers?: Record<string, string>;
  body?: unknown;
}

export interface RequestReponse<D> {
  error?: string;
  data: D | null;
}

@Injectable()
export class RequestService {
  async execute<T>(config: RequestConfig): Promise<RequestReponse<T>> {
    const { url, method = 'GET', headers = {}, body } = config;

    const response = await fetch(url, {
      method,
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    const requestResponse: RequestReponse<T> = {
      data: null,
    };

    if (!response.ok) {
      const errorText = await response.text();
      requestResponse.error = `HTTP Error ${response.status}: ${errorText}`;
      return requestResponse;
    }

    requestResponse.data = await response.json();
    return requestResponse;
  }
}
