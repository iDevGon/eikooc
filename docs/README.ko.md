## Eikooc Monorepo (한국어)

[English](../README.md) | 한국어

브라우저와 서버에서 모두 사용할 수 있는 모던 쿠키 라이브러리입니다. 이 모노레포는 코어 패키지와 각 프레임워크 어댑터(React, Svelte, Vue)로 구성됩니다.

### 패키지

- `@eikooc/core` — 순수 TS 코어 (파싱/직렬화 + 브라우저 조작)
- `@eikooc/react` — React용 훅
- `@eikooc/svelte` — Svelte용 store 유틸
- `@eikooc/vue` — Vue용 composable

폴더 구조: `packages/`

- `packages/eikooc` → `@eikooc/core`
- `packages/react` → `@eikooc/react`
- `packages/svelte` → `@eikooc/svelte`
- `packages/vue` → `@eikooc/vue`

### 요구 사항

- Node 22 권장
- pnpm 9 이상

### 설치 (레포 개발자용)

```bash
pnpm i
pnpm test
pnpm build
```

### 루트 스크립트

- `pnpm test` — Vitest로 모든 패키지 테스트
- `pnpm build` — 모든 패키지 빌드(tsup)
- `pnpm dev` — 워크스페이스 전체 watch 빌드
- `pnpm typecheck` — 타입 검사

### 빠른 예제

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

코어 사용:

```ts
import { get, set, remove, parse, serialize } from "@eikooc/core";

set("a", "1", { path: "/", sameSite: "lax" });
const v = get("a");
remove("a");

const obj = parse("a=1; b=hello%20world");
const header = serialize("sid", "abc", { httpOnly: true, path: "/" });
```

### 라이선스

MIT
