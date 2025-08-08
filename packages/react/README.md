## @eikooc/react

English | [한국어](docs/README.ko.md)

React hooks built on top of `@eikooc/core`.

### Install

```bash
pnpm add @eikooc/react @eikooc/core
```

React 18+ is a peer dependency.

### useCookie

Read/set/remove a cookie with a simple hook.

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

Return type: `[string | null, (value: string, opts?: CookieOptions) => void, () => void]`

### SSR notes

Before mount there may be no `document`, so the initial value can be `null`.

### License

MIT
