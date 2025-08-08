## @eikooc/svelte

English | [한국어](docs/README.ko.md)

Svelte store utilities built on top of `@eikooc/core`.

### Install

```bash
pnpm add @eikooc/svelte @eikooc/core
```

Svelte 4+ is a peer dependency.

### cookieStore

Creates a Svelte `writable` store synced with a cookie.

```ts
import { get } from "svelte/store";
import { cookieStore } from "@eikooc/svelte";

const token = cookieStore("token", { path: "/" });

token.set("abc");
console.log(get(token)); // "abc"

token.remove();
console.log(get(token)); // null
```

Return type: `Writable<string | null> & { remove: () => void }`

### SSR notes

In non-browser environments the initial value can be `null`.

### License

MIT
