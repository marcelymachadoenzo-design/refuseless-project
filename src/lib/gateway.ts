import { getSession, setSession } from "./session";

/**
 * Client for the SEM RECUSA gateway (New API).
 * The site is the commercial front end; the gateway is the backend that owns
 * accounts, API keys, quota and usage. Everything here talks to its REST API.
 */

export const DEFAULT_GATEWAY_URL = "https://api.semrecusa.com.br";
export const QUOTA_PER_USD = 500_000;

/**
 * Browser-side base for gateway API calls. Defaults to the same-origin proxy
 * (/gw/*) served by this site, which forwards to the gateway (see
 * src/routes/gw/$.ts). Set VITE_GATEWAY_URL to call a gateway directly.
 */
export function gatewayUrl(): string {
  const env = import.meta.env as Record<string, string | undefined>;
  const raw = env["VITE_GATEWAY_URL"] || "/gw";
  return raw.replace(/\/+$/, "");
}

/** Public base URL customers use in their own code (OpenAI-compatible /v1). */
export function publicApiBase(): string {
  const env = import.meta.env as Record<string, string | undefined>;
  const raw = env["VITE_PUBLIC_API_URL"] || `${DEFAULT_GATEWAY_URL}/v1`;
  return raw.replace(/\/+$/, "");
}

export class GatewayError extends Error {
  status: number;
  code: string | undefined;

  constructor(message: string, status = 0, code?: string) {
    super(message);
    this.name = "GatewayError";
    this.status = status;
    this.code = code;
  }
}

type Envelope<T> = {
  success?: boolean;
  message?: string;
  code?: string;
  data?: T;
};

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  auth?: boolean;
};

async function requestEnvelope<T>(path: string, options: RequestOptions = {}): Promise<Envelope<T>> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.auth) {
    const session = getSession();
    if (!session) {
      throw new GatewayError("Sua sessão expirou. Entre novamente.", 401, "NO_SESSION");
    }
    headers["Authorization"] = `Bearer ${session.token}`;
    headers["New-Api-User"] = String(session.user.id);
  }

  let response: Response;
  try {
    const init: RequestInit = { method: options.method ?? "GET", headers };
    if (options.body !== undefined) init.body = JSON.stringify(options.body);
    response = await fetch(gatewayUrl() + path, init);
  } catch {
    throw new GatewayError("Não foi possível falar com o servidor. Tente novamente.");
  }

  let payload: Envelope<T> | null = null;
  try {
    payload = (await response.json()) as Envelope<T>;
  } catch {
    payload = null;
  }

  if (!response.ok || !payload || payload.success === false) {
    const message = payload?.message || `Erro ${response.status} no servidor.`;
    if (options.auth && response.status === 401) setSession(null);
    throw new GatewayError(message, response.status, payload?.code);
  }
  return payload;
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const payload = await requestEnvelope<T>(path, options);
  return payload.data as T;
}

/* ── Types (subset of the gateway payloads the site reads) ─────────────── */

export type GatewayUser = {
  id: number;
  username: string;
  display_name: string;
  email: string;
  role: number;
  status: number;
  group: string;
  quota: number;
  used_quota: number;
  request_count: number;
};

export type LoginData = {
  access_token: string;
  token_type: string;
  access_expires_at: number;
  user: GatewayUser;
};

export type GatewayToken = {
  id: number;
  user_id: number;
  name: string;
  /** Masked (e.g. sk-nYNe****88BM) in list responses; full key only on reveal. */
  key: string;
  status: number;
  remain_quota: number;
  unlimited_quota: boolean;
  used_quota: number;
  created_time: number;
  accessed_time: number;
  expired_time: number;
  group: string;
  model_limits_enabled: boolean;
  model_limits: string;
  allow_ips: string;
};

export type PageInfo<T> = {
  page: number;
  page_size: number;
  total: number;
  items: T[];
};

export type UsageLog = {
  id: number;
  created_at: number;
  type: number;
  content: string;
  token_name: string;
  model_name: string;
  quota: number;
  prompt_tokens: number;
  completion_tokens: number;
  use_time: number;
  is_stream: boolean;
  group: string;
};

export type UsageStat = {
  quota: number;
  rpm: number;
  tpm: number;
};

export type PricingModel = {
  model_name: string;
  quota_type: number;
  model_ratio: number;
  completion_ratio: number;
  cache_ratio: number;
  model_price: number;
  enable_groups: string[];
  supported_endpoint_types: string[];
  owner_by: string;
};

export type PricingData = {
  data: PricingModel[];
  group_ratio: Record<string, number>;
  usable_group: Record<string, string>;
};

/* ── Endpoints ─────────────────────────────────────────────────────────── */

export async function login(username: string, password: string): Promise<LoginData> {
  return request<LoginData>("/api/user/login", {
    method: "POST",
    body: { username, password },
  });
}

export type GatewayStatus = {
  version?: string;
  system_name?: string;
  register_enabled?: boolean;
  password_register_enabled?: boolean;
  password_login_enabled?: boolean;
  email_verification?: boolean;
  turnstile_check?: boolean;
  server_address?: string;
};

/** Public runtime flags (registration, email verification, etc.). */
export async function getStatus(): Promise<GatewayStatus> {
  return request<GatewayStatus>("/api/status");
}

/**
 * Registration. When the gateway has email verification enabled, the body
 * must carry email + the 6-digit verification_code sent by sendVerificationCode.
 */
export async function register(input: {
  username: string;
  password: string;
  email?: string;
  verification_code?: string;
}): Promise<void> {
  const body: Record<string, string> = {
    username: input.username,
    password: input.password,
  };
  if (input.email) body["email"] = input.email;
  if (input.verification_code) body["verification_code"] = input.verification_code;
  await request<unknown>("/api/user/register", { method: "POST", body });
}

/** Asks the gateway to e-mail a 6-digit signup code (only when email verification is on). */
export async function sendVerificationCode(email: string): Promise<void> {
  await requestEnvelope<unknown>(`/api/verification?email=${encodeURIComponent(email)}`);
}

/** Asks the gateway to e-mail a password-reset link (response is always generic). */
export async function sendPasswordResetEmail(email: string): Promise<void> {
  await requestEnvelope<unknown>(`/api/reset_password?email=${encodeURIComponent(email)}`);
}

export async function getSelf(): Promise<GatewayUser> {
  return request<GatewayUser>("/api/user/self", { auth: true });
}

export async function listTokens(page = 1, pageSize = 100): Promise<PageInfo<GatewayToken>> {
  return request<PageInfo<GatewayToken>>(
    `/api/token/?p=${page}&page_size=${pageSize}`,
    { auth: true },
  );
}

export async function createToken(input: { name: string }): Promise<void> {
  await request<unknown>("/api/token/", {
    method: "POST",
    auth: true,
    body: {
      name: input.name,
      remain_quota: 0,
      unlimited_quota: true,
      expired_time: -1,
      model_limits_enabled: false,
      model_limits: "",
      allow_ips: "",
      group: "default",
      allow_user_quota_query: true,
    },
  });
}

/** Reveals the full secret key (gateway returns the raw 48-char key; add sk-). */
export async function revealTokenKey(id: number): Promise<string> {
  const data = await request<{ key: string }>(`/api/token/${id}/key`, {
    method: "POST",
    auth: true,
  });
  const key = data.key ?? "";
  return key.startsWith("sk-") ? key : `sk-${key}`;
}

export async function deleteToken(id: number): Promise<void> {
  await request<unknown>(`/api/token/${id}`, { method: "DELETE", auth: true });
}

export async function getUsageLogs(page = 1, pageSize = 20): Promise<PageInfo<UsageLog>> {
  return request<PageInfo<UsageLog>>(`/api/log/self?p=${page}&page_size=${pageSize}&type=2`, {
    auth: true,
  });
}

export async function getUsageStat(
  startTimestamp?: number,
  endTimestamp?: number,
): Promise<UsageStat> {
  const params = new URLSearchParams();
  if (startTimestamp) params.set("start_timestamp", String(startTimestamp));
  if (endTimestamp) params.set("end_timestamp", String(endTimestamp));
  const query = params.toString();
  return request<UsageStat>(`/api/log/self/stat${query ? `?${query}` : ""}`, { auth: true });
}

type PricingEnvelope = Envelope<PricingModel[]> & {
  group_ratio?: Record<string, number>;
  usable_group?: Record<string, string>;
};

export async function getPricing(): Promise<PricingData> {
  // /api/pricing returns the model list in "data" and the ratios/groups next to it.
  const payload = (await requestEnvelope<PricingModel[]>("/api/pricing")) as PricingEnvelope;
  return {
    data: payload.data ?? [],
    group_ratio: payload.group_ratio ?? {},
    usable_group: payload.usable_group ?? {},
  };
}

/* ── Formatting helpers ────────────────────────────────────────────────── */

export function quotaToUsd(quota: number): number {
  return quota / QUOTA_PER_USD;
}

export function formatUsd(usd: number): string {
  const fractionDigits = Math.abs(usd) > 0 && Math.abs(usd) < 0.01 ? 4 : 2;
  return usd.toLocaleString("pt-BR", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}

export function formatQuotaUsd(quota: number): string {
  return formatUsd(quotaToUsd(quota));
}

export function formatInt(value: number): string {
  return value.toLocaleString("pt-BR");
}

export function formatDateTime(unixSeconds: number): string {
  if (!unixSeconds || unixSeconds < 0) return "—";
  return new Date(unixSeconds * 1000).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

/** Friendly pt-BR message for the gateway's English error strings. */
export function describeGatewayError(error: unknown): string {
  if (!(error instanceof GatewayError)) return "Algo deu errado. Tente novamente.";
  const message = error.message;
  if (error.status === 429) return "Muitas tentativas. Aguarde alguns minutos e tente de novo.";
  if (/username or password is incorrect/i.test(message)) return "Usuário ou senha incorretos.";
  if (/email verification is enabled/i.test(message)) {
    return "Informe o e-mail e o código de verificação.";
  }
  if (/email/i.test(message) && /already|in use|taken|exists/i.test(message)) {
    return "Este e-mail já está cadastrado.";
  }
  if (/already exists|already taken|already in use/i.test(message)) {
    return "Este nome de usuário já está em uso. Escolha outro.";
  }
  if (/verification code|reset link|invalid.*code|code.*(incorrect|expired|invalid)/i.test(message)) {
    return "Código de verificação inválido ou expirado.";
  }
  if (/invalid.*email|email.*invalid|valid email/i.test(message)) return "E-mail inválido.";
  if (/email verification.*disabled/i.test(message)) {
    return "A confirmação por e-mail ainda não está ativada.";
  }
  if (/disabled by administrator/i.test(message)) {
    return "O cadastro está temporariamente desativado.";
  }
  if (/password/i.test(message) && /(length|at least|minimum)/i.test(message)) {
    return "A senha precisa ter pelo menos 8 caracteres.";
  }
  if (/username/i.test(message) && /(length|max|invalid)/i.test(message)) {
    return "Nome de usuário inválido.";
  }
  return message;
}

/** Input price in US$ per 1M tokens, derived from the gateway's model_ratio. */
export function modelInputPriceUsd(model: PricingModel): number {
  return model.model_ratio * 2;
}

export function modelOutputPriceUsd(model: PricingModel): number {
  return modelInputPriceUsd(model) * model.completion_ratio;
}

export function modelCachePriceUsd(model: PricingModel): number {
  return modelInputPriceUsd(model) * model.cache_ratio;
}
