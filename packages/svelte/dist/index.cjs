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
  cookieStore: () => cookieStore
});
module.exports = __toCommonJS(index_exports);
var import_store = require("svelte/store");
var import_core = require("@eikooc/core");
function cookieStore(name, options) {
  const initial = typeof document === "undefined" ? null : (0, import_core.get)(name, options);
  const {
    subscribe,
    set: setStore,
    update: updateStore
  } = (0, import_store.writable)(initial);
  const set = (newValue, setOptions) => {
    (0, import_core.set)(name, newValue, { ...options, ...setOptions });
    setStore(typeof document === "undefined" ? null : (0, import_core.get)(name, options));
  };
  const remove = () => {
    const removalOptions = options ? {
      path: options.path,
      domain: options.domain,
      secure: options.secure,
      sameSite: options.sameSite
    } : void 0;
    (0, import_core.remove)(name, removalOptions);
    setStore(null);
  };
  const update = (updater) => {
    const current = typeof document === "undefined" ? null : (0, import_core.get)(name, options);
    const next = updater(current);
    if (next == null) {
      remove();
    } else {
      set(String(next));
    }
  };
  return { subscribe, set, update, remove };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  cookieStore
});
