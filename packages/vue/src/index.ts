import { onMounted, ref } from "vue";
import { get, set, remove, type CookieOptions } from "@eikooc/core";

export type { CookieOptions } from "@eikooc/core";

export function useCookie(name: string, options?: CookieOptions) {
  const value = ref<string | null>(
    typeof document === "undefined" ? null : get(name, options)
  );

  onMounted(() => {
    value.value = get(name, options);
  });

  const setValue = (newValue: string, setOptions?: CookieOptions) => {
    set(name, newValue, { ...options, ...setOptions });
    value.value = typeof document === "undefined" ? null : get(name, options);
  };

  const removeValue = () => {
    const removalOptions = options
      ? {
          path: options.path,
          domain: options.domain,
          secure: options.secure,
          sameSite: options.sameSite,
        }
      : undefined;
    remove(name, removalOptions as any);
    value.value = null;
  };

  return { value, set: setValue, remove: removeValue } as const;
}
