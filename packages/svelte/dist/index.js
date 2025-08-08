// src/index.ts
import { writable } from "svelte/store";
import {
  get as getCookie,
  set as setCookie,
  remove as removeCookie
} from "@eikooc/core";
function cookieStore(name, options) {
  const initial = typeof document === "undefined" ? null : getCookie(name, options);
  const {
    subscribe,
    set: setStore,
    update: updateStore
  } = writable(initial);
  const set = (newValue, setOptions) => {
    setCookie(name, newValue, { ...options, ...setOptions });
    setStore(typeof document === "undefined" ? null : getCookie(name, options));
  };
  const remove = () => {
    const removalOptions = options ? {
      path: options.path,
      domain: options.domain,
      secure: options.secure,
      sameSite: options.sameSite
    } : void 0;
    removeCookie(name, removalOptions);
    setStore(null);
  };
  const update = (updater) => {
    const current = typeof document === "undefined" ? null : getCookie(name, options);
    const next = updater(current);
    if (next == null) {
      remove();
    } else {
      set(String(next));
    }
  };
  return { subscribe, set, update, remove };
}
export {
  cookieStore
};
