## @eikooc/vue

English | [한국어](docs/README.ko.md)

Vue 3 composables built on top of `@eikooc/core`.

### Install

```bash
pnpm add @eikooc/vue @eikooc/core
```

Vue 3+ is a peer dependency.

### useCookie

Read/set/remove a cookie as a simple composable.

```ts
import { useCookie } from "@eikooc/vue";

const cookie = useCookie("token", { path: "/" });
cookie.set("abc");
console.log(cookie.value.value); // "abc"
cookie.remove();
```

Return type: `{ value: Ref<string | null>, set: (v: string, opts?: CookieOptions) => void, remove: () => void }`

### SSR notes

Before mount there may be no `document`, so the value can be `null`.

### License

MIT
