import axios from "axios";
import type { AxiosInstance } from "axios";
import type { ApiEndpoint } from "~/types/api.types";

export class Api {
  private static instance: AxiosInstance;

  static initialize(): void {
    if (!Api.instance) {
      Api.instance = axios.create({
        baseURL: "",
      });
    }
  }

  private static getInstance(): AxiosInstance {
    return Api.instance;
  }

  static async get<T>(endpoint: ApiEndpoint): Promise<T> {
    const { data } = await Api.getInstance().get<T>(endpoint);
    return data;
  }

  static async post<T>(endpoint: ApiEndpoint, body?: unknown): Promise<T> {
    const { data } = await Api.getInstance().post<T>(endpoint, body);
    return data;
  }

  static async put<T>(endpoint: ApiEndpoint, body?: unknown): Promise<T> {
    const { data } = await Api.getInstance().put<T>(endpoint, body);
    return data;
  }

  static async patch<T>(endpoint: ApiEndpoint, body?: unknown): Promise<T> {
    const { data } = await Api.getInstance().patch<T>(endpoint, body);
    return data;
  }

  static async delete<T>(endpoint: ApiEndpoint): Promise<T> {
    const { data } = await Api.getInstance().delete<T>(endpoint);
    return data;
  }
}
