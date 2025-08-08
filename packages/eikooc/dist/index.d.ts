type SameSite = "lax" | "strict" | "none";
interface CookieOptions {
    path?: string;
    domain?: string;
    secure?: boolean;
    httpOnly?: boolean;
    sameSite?: SameSite;
    expires?: Date;
    maxAge?: number;
    encode?: (value: string) => string;
    decode?: (value: string) => string;
}
declare function get(name: string, options?: Pick<CookieOptions, "decode">): string | null;
declare function has(name: string): boolean;
declare function set(name: string, value: string, options?: CookieOptions): void;
declare function remove(name: string, options?: Omit<CookieOptions, "expires" | "maxAge" | "encode" | "decode">): void;
declare function parse(cookieHeader: string, options?: Pick<CookieOptions, "decode">): Record<string, string>;
declare function serialize(name: string, value: string, options?: CookieOptions): string;

export { type CookieOptions, type SameSite, get, has, parse, remove, serialize, set };
