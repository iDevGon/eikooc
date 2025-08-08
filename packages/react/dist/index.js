// src/index.ts
import { useCallback, useEffect, useState } from "react";
import {
  get as getCookie,
  set as setCookie,
  remove as removeCookie
} from "@eikooc/core";
function useCookie(name, options) {
  const [value, setValue] = useState(
    () => typeof document === "undefined" ? null : getCookie(name, options)
  );
  useEffect(() => {
    if (typeof document === "undefined") return;
    setValue(getCookie(name, options));
  }, [name]);
  const set = useCallback(
    (newValue, setOptions) => {
      setCookie(name, newValue, { ...options, ...setOptions });
      setValue(
        typeof document === "undefined" ? null : getCookie(name, options)
      );
    },
    [name, options]
  );
  const remove = useCallback(() => {
    const removalOptions = options ? {
      path: options.path,
      domain: options.domain,
      secure: options.secure,
      sameSite: options.sameSite
    } : void 0;
    removeCookie(name, removalOptions);
    setValue(null);
  }, [name, options]);
  return [value, set, remove];
}
export {
  useCookie
};
