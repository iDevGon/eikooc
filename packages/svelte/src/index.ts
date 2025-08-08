import { writable, type Writable } from "svelte/store";
import {
  get as getCookie,
  set as setCookie,
  remove as removeCookie,
  type CookieOptions,
} from "@eikooc/core";

export type { CookieOptions } from "@eikooc/core";

export function cookieStore(
  name: string,
  options?: CookieOptions
): Writable<string | null> & { remove: () => void } {
  const initial =
    typeof document === "undefined" ? null : getCookie(name, options);
  const {
    subscribe,
    set: setStore,
    update: updateStore,
  } = writable<string | null>(initial);

  const set = (newValue: string, setOptions?: CookieOptions) => {
    setCookie(name, newValue, { ...options, ...setOptions });
    setStore(typeof document === "undefined" ? null : getCookie(name, options));
  };

  const remove = () => {
    const removalOptions = options
      ? {
          path: options.path,
          domain: options.domain,
          secure: options.secure,
          sameSite: options.sameSite,
        }
      : undefined;
    removeCookie(name, removalOptions as any);
    setStore(null);
  };

  const update: Writable<string | null>["update"] = (updater) => {
    const current =
      typeof document === "undefined" ? null : getCookie(name, options);
    const next = updater(current);
    if (next == null) {
      remove();
    } else {
      set(String(next));
    }
  };

  return { subscribe, set, update, remove };
}
