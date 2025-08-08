## @eikooc/vue (한국어)

[English](../README.md) | 한국어

`@eikooc/core`를 기반으로 Vue 3에서 사용할 수 있는 composable을 제공합니다.

### 설치

```bash
pnpm add @eikooc/vue @eikooc/core
```

Vue 3 이상이 peer dependency 입니다.

### useCookie

쿠키를 읽고/설정하고/삭제하는 Vue composable입니다.

```ts
import { useCookie } from "@eikooc/vue";

const cookie = useCookie("token", { path: "/" });
cookie.set("abc");
console.log(cookie.value.value); // "abc"
cookie.remove();
```

반환 형태: `{ value: Ref<string | null>, set: (v: string, opts?: CookieOptions) => void, remove: () => void }`

### SSR 주의

마운트 전에는 `document`가 없을 수 있어 값이 `null`일 수 있습니다.

### 라이선스

MIT
