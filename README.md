## Eikooc Monorepo

English | [한국어](docs/README.ko.md)

A modern cookie library for both browsers and server/edge environments. This monorepo contains the core package and framework adapters for React, Svelte, and Vue.

### Packages

- `@eikooc/core` — TypeScript core (parse/serialize + browser cookie operations)
- `@eikooc/react` — React hooks
- `@eikooc/svelte` — Svelte store utilities
- `@eikooc/vue` — Vue composables

Structure under `packages/`:

- `packages/eikooc` → `@eikooc/core`
- `packages/react` → `@eikooc/react`
- `packages/svelte` → `@eikooc/svelte`
- `packages/vue` → `@eikooc/vue`

### Requirements

- Node 22 recommended
- pnpm 9+

### Setup (for contributors)

```bash
pnpm i
pnpm test
pnpm build
```

### Root scripts

- `pnpm test` — Run all tests with Vitest
- `pnpm build` — Build all packages (tsup)
- `pnpm dev` — Watch build across the workspace
- `pnpm typecheck` — Type checking

### Quick examples

React:

```tsx
import { useCookie } from "@eikooc/react";

function Example() {
  const [token, setToken, removeToken] = useCookie("token", { path: "/" });
  // ...
}
```

Svelte:

```ts
import { cookieStore } from "@eikooc/svelte";

const token = cookieStore("token", { path: "/" });
```

Vue:

```ts
import { useCookie } from "@eikooc/vue";

const cookie = useCookie("token", { path: "/" });
```

Core:

```ts
import { get, set, remove, parse, serialize } from "@eikooc/core";

set("a", "1", { path: "/", sameSite: "lax" });
const v = get("a");
remove("a");

const obj = parse("a=1; b=hello%20world");
const header = serialize("sid", "abc", { httpOnly: true, path: "/" });
```

### License

MIT
