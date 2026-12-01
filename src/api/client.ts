import createClient from "openapi-fetch";
import { apiBaseUrl } from "../config.ts";
import type { paths } from "./schema.d.ts";

/** 要求のたびに globalThis.fetch を呼ぶ API クライアント。画面はこのクライアントで API を呼ぶ */
export const client = createClient<paths>({
  baseUrl: apiBaseUrl,
  fetch: (request) => globalThis.fetch(request),
});
