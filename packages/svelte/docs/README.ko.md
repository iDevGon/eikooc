## @eikooc/svelte (한국어)

[English](../README.md) | 한국어

`@eikooc/core`를 기반으로 Svelte에서 사용할 수 있는 store 유틸리티를 제공합니다.

### 설치

```bash
pnpm add @eikooc/svelte @eikooc/core
```

Svelte 4 이상이 peer dependency 입니다.

### cookieStore

쿠키와 동기화되는 Svelte `writable` store를 만듭니다.

```ts
import { get } from "svelte/store";
import { cookieStore } from "@eikooc/svelte";

const token = cookieStore("token", { path: "/" });

token.set("abc");
console.log(get(token)); // "abc"

token.remove();
console.log(get(token)); // null
```

반환 형태: `Writable<string | null> & { remove: () => void }`

### SSR 주의

브라우저 환경이 아닐 때 초기값은 `null`일 수 있습니다.

### 라이선스

MIT
