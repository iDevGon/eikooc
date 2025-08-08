## @eikooc/react (한국어)

[English](../README.md) | 한국어

`@eikooc/core` 기반의 React 훅을 제공합니다.

### 설치

```bash
pnpm add @eikooc/react @eikooc/core
```

React 18 이상이 peer dependency 입니다.

### useCookie

쿠키를 읽고/설정하고/삭제하는 훅입니다.

```tsx
import { useCookie } from "@eikooc/react";

export function Example() {
  const [value, setValue, remove] = useCookie("token", { path: "/" });

  return (
    <div>
      <div>value: {value}</div>
      <button onClick={() => setValue("abc")}>set</button>
      <button onClick={() => remove()}>remove</button>
    </div>
  );
}
```

반환 타입: `[string | null, (value: string, opts?: CookieOptions) => void, () => void]`

### SSR 주의

마운트 전에는 `document`가 없을 수 있으므로 초기값은 `null`일 수 있습니다. 필요한 경우 마운트 이후 로직을 고려하세요.

### 라이선스

MIT
