export type SameSite = "lax" | "strict" | "none";

export interface CookieOptions {
  path?: string;
  domain?: string;
  secure?: boolean;
  httpOnly?: boolean; // serialize 전용
  sameSite?: SameSite;
  expires?: Date;
  maxAge?: number; // seconds
  encode?: (value: string) => string;
  decode?: (value: string) => string;
}

const DEFAULT_PATH = "/";
const DEFAULT_SAMESITE: SameSite = "lax";
const defaultEncode = (v: string) => encodeURIComponent(v);
const defaultDecode = (v: string) => decodeURIComponent(v);

export function get(
  name: string,
  options?: Pick<CookieOptions, "decode">
): string | null {
  if (typeof document === "undefined") return null;
  if (!name) return null;

  const decode = options?.decode ?? defaultDecode;
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  for (const pair of cookies) {
    const idx = pair.indexOf("=");
    const key = idx > -1 ? pair.slice(0, idx) : pair;
    if (key === name) {
      const raw = idx > -1 ? pair.slice(idx + 1) : "";
      try {
        return decode(raw);
      } catch {
        return raw;
      }
    }
  }
  return null;
}

export function has(name: string): boolean {
  return get(name) !== null;
}

export function set(
  name: string,
  value: string,
  options: CookieOptions = {}
): void {
  if (typeof document === "undefined") return;
  if (!name) throw new Error("Cookie name is required");

  const {
    path = DEFAULT_PATH,
    domain,
    secure,
    sameSite = DEFAULT_SAMESITE,
    expires,
    maxAge,
    encode = defaultEncode,
  } = options;

  const encoded = (() => {
    try {
      return encode(value);
    } catch {
      return value;
    }
  })();

  let cookie = `${name}=${encoded}`;
  if (path) cookie += `; Path=${path}`;
  if (domain) cookie += `; Domain=${domain}`;
  if (typeof maxAge === "number") cookie += `; Max-Age=${Math.floor(maxAge)}`;
  if (expires instanceof Date) cookie += `; Expires=${expires.toUTCString()}`;
  if (secure) cookie += `; Secure`;
  if (sameSite) cookie += `; SameSite=${sameSite}`;

  document.cookie = cookie;
}

export function remove(
  name: string,
  options: Omit<CookieOptions, "expires" | "maxAge" | "encode" | "decode"> = {}
): void {
  if (typeof document === "undefined") return;
  set(name, "", {
    ...options,
    expires: new Date(0),
    maxAge: 0,
  });
}

export function parse(
  cookieHeader: string,
  options?: Pick<CookieOptions, "decode">
): Record<string, string> {
  const decode = options?.decode ?? defaultDecode;
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;

  const pairs = cookieHeader.split(/; */);
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx < 0) continue;
    const key = pair.slice(0, idx).trim();
    const raw = pair.slice(idx + 1).trim();
    if (!key) continue;
    try {
      result[key] = decode(raw);
    } catch {
      result[key] = raw;
    }
  }
  return result;
}

export function serialize(
  name: string,
  value: string,
  options: CookieOptions = {}
): string {
  if (!name) throw new Error("Cookie name is required");

  const {
    path = DEFAULT_PATH,
    domain,
    secure,
    httpOnly,
    sameSite = DEFAULT_SAMESITE,
    expires,
    maxAge,
    encode = defaultEncode,
  } = options;

  const encoded = (() => {
    try {
      return encode(value);
    } catch {
      return value;
    }
  })();

  let str = `${name}=${encoded}`;
  if (path) str += `; Path=${path}`;
  if (domain) str += `; Domain=${domain}`;
  if (typeof maxAge === "number") str += `; Max-Age=${Math.floor(maxAge)}`;
  if (expires instanceof Date) str += `; Expires=${expires.toUTCString()}`;
  if (secure) str += `; Secure`;
  if (httpOnly) str += `; HttpOnly`;
  if (sameSite) str += `; SameSite=${sameSite}`;
  return str;
}
