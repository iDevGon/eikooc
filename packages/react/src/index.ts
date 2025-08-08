import { useCallback, useEffect, useState } from "react";
import {
  get as getCookie,
  set as setCookie,
  remove as removeCookie,
  type CookieOptions,
} from "@eikooc/core";

export type { CookieOptions } from "@eikooc/core";

export function useCookie(
  name: string,
  options?: CookieOptions
): readonly [
  string | null,
  (value: string, opts?: CookieOptions) => void,
  () => void
] {
  const [value, setValue] = useState<string | null>(() =>
    typeof document === "undefined" ? null : getCookie(name, options)
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    setValue(getCookie(name, options));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name]);

  const set = useCallback(
    (newValue: string, setOptions?: CookieOptions) => {
      setCookie(name, newValue, { ...options, ...setOptions });
      setValue(
        typeof document === "undefined" ? null : getCookie(name, options)
      );
    },
    [name, options]
  );

  const remove = useCallback(() => {
    const removalOptions = options
      ? {
          path: options.path,
          domain: options.domain,
          secure: options.secure,
          sameSite: options.sameSite,
        }
      : undefined;
    removeCookie(name, removalOptions as any);
    setValue(null);
  }, [name, options]);

  return [value, set, remove] as const;
}
