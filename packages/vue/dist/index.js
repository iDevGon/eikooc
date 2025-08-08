// src/index.ts
import { onMounted, ref } from "vue";
import { get, set, remove } from "@eikooc/core";
function useCookie(name, options) {
  const value = ref(
    typeof document === "undefined" ? null : get(name, options)
  );
  onMounted(() => {
    value.value = get(name, options);
  });
  const setValue = (newValue, setOptions) => {
    set(name, newValue, { ...options, ...setOptions });
    value.value = typeof document === "undefined" ? null : get(name, options);
  };
  const removeValue = () => {
    const removalOptions = options ? {
      path: options.path,
      domain: options.domain,
      secure: options.secure,
      sameSite: options.sameSite
    } : void 0;
    remove(name, removalOptions);
    value.value = null;
  };
  return { value, set: setValue, remove: removeValue };
}
export {
  useCookie
};
