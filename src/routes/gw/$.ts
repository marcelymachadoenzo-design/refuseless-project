import { createFileRoute } from "@tanstack/react-router";

/**
 * Same-origin proxy from the site to the SEM RECUSA gateway (New API).
 *
 * The gateway's /api/* routes do not emit CORS headers (only the inference
 * routes do), so the browser talks to /gw/* on this site and the site server
 * forwards to the gateway. GATEWAY_URL points at the gateway from the server
 * side (internal compose DNS in production, public URL in dev).
 *
 * Declared locally because the project's tsconfig does not include Node types.
 */
declare const process: { env: Record<string, string | undefined> } | undefined;

const DEFAULT_GATEWAY = "https://api.semrecusa.com.br";

function gatewayBase(): string {
  const fromEnv = typeof process !== "undefined" ? process.env["GATEWAY_URL"] : undefined;
  return (fromEnv || DEFAULT_GATEWAY).replace(/\/+$/, "");
}

async function proxy(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const rest = url.pathname.replace(/^\/gw/, "");
  const target = `${gatewayBase()}${rest}${url.search}`;

  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("connection");
  headers.delete("content-length");
  headers.delete("accept-encoding");
  headers.delete("origin");
  headers.delete("referer");
  headers.delete("cookie");

  const method = request.method.toUpperCase();
  const init: RequestInit = { method, headers, redirect: "manual" };
  if (method !== "GET" && method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }

  let upstream: Response;
  try {
    upstream = await fetch(target, init);
  } catch {
    return Response.json(
      { success: false, message: "Não foi possível falar com o gateway." },
      { status: 502 },
    );
  }

  const responseHeaders = new Headers(upstream.headers);
  responseHeaders.delete("content-encoding");
  responseHeaders.delete("content-length");
  responseHeaders.delete("transfer-encoding");
  responseHeaders.delete("set-cookie");

  return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
}

export const Route = createFileRoute("/gw/$")({
  server: {
    handlers: {
      ANY: ({ request }) => proxy(request),
    },
  },
});
