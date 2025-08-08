"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  get: () => get,
  has: () => has,
  parse: () => parse,
  remove: () => remove,
  serialize: () => serialize,
  set: () => set
});
module.exports = __toCommonJS(index_exports);
var DEFAULT_PATH = "/";
var DEFAULT_SAMESITE = "lax";
var defaultEncode = (v) => encodeURIComponent(v);
var defaultDecode = (v) => decodeURIComponent(v);
function get(name, options) {
  var _a;
  if (typeof document === "undefined") return null;
  if (!name) return null;
  const decode = (_a = options == null ? void 0 : options.decode) != null ? _a : defaultDecode;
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
function has(name) {
  return get(name) !== null;
}
function set(name, value, options = {}) {
  if (typeof document === "undefined") return;
  if (!name) throw new Error("Cookie name is required");
  const {
    path = DEFAULT_PATH,
    domain,
    secure,
    sameSite = DEFAULT_SAMESITE,
    expires,
    maxAge,
    encode = defaultEncode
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
function remove(name, options = {}) {
  if (typeof document === "undefined") return;
  set(name, "", {
    ...options,
    expires: /* @__PURE__ */ new Date(0),
    maxAge: 0
  });
}
function parse(cookieHeader, options) {
  var _a;
  const decode = (_a = options == null ? void 0 : options.decode) != null ? _a : defaultDecode;
  const result = {};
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
function serialize(name, value, options = {}) {
  if (!name) throw new Error("Cookie name is required");
  const {
    path = DEFAULT_PATH,
    domain,
    secure,
    httpOnly,
    sameSite = DEFAULT_SAMESITE,
    expires,
    maxAge,
    encode = defaultEncode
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  get,
  has,
  parse,
  remove,
  serialize,
  set
});
