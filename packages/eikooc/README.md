## @eikooc/core

English | [한국어](docs/README.ko.md)

Lightweight cookie utilities for both browser and server/edge environments. Provides browser cookie operations (`document.cookie`) and header parse/serialize helpers.

### Install

```bash
pnpm add @eikooc/core
```

### Basic usage

```ts
import { get, has, set, remove, parse, serialize } from "@eikooc/core";

set("token", "abc", { path: "/", sameSite: "lax" });
const value = get("token");
const exists = has("token");
remove("token", { path: "/" });

// server/edge
const parsed = parse("a=1; b=hello%20world");
const header = serialize("sid", "xyz", { httpOnly: true, path: "/" });
```

### API

- **get(name, options?) → string | null**: Read cookie in browser
- **has(name) → boolean**: Existence check
- **set(name, value, options?) → void**: Write cookie in browser
- **remove(name, options?) → void**: Remove cookie in browser (expire)
- **parse(header, options?) → Record<string, string>**: Parse `Cookie` header
- **serialize(name, value, options?) → string**: Build `Set-Cookie` header

### CookieOptions

- `path`, `domain`, `secure`, `httpOnly` (serialize only), `sameSite` ("lax" | "strict" | "none"), `expires: Date`, `maxAge: number (sec)`, `encode`, `decode`

### Notes

- In non-browser environments, `get/has/set/remove` do not manipulate real cookies and may return `null/false`.
- Prefer `parse/serialize` on server/edge.

### License

MIT
