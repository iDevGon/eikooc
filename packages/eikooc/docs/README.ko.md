## @eikooc/core (한국어)

[English](../README.md) | 한국어

가벼운 쿠키 유틸리티 코어 패키지입니다. 브라우저 쿠키 접근(`document.cookie`)과 서버/엣지 환경에서의 파싱/직렬화를 모두 지원합니다.

### 설치

```bash
pnpm add @eikooc/core
```

### 기본 사용법

```ts
import { get, has, set, remove, parse, serialize } from "@eikooc/core";

set("token", "abc", { path: "/", sameSite: "lax" });
const value = get("token");
const exists = has("token");
remove("token", { path: "/" });

// 서버/엣지에서
const parsed = parse("a=1; b=hello%20world");
const header = serialize("sid", "xyz", { httpOnly: true, path: "/" });
```

### API 요약

- **get(name, options?) → string | null**: 브라우저에서 쿠키 읽기
- **has(name) → boolean**: 존재 여부
- **set(name, value, options?) → void**: 브라우저에 쿠키 쓰기
- **remove(name, options?) → void**: 브라우저에서 쿠키 삭제(만료)
- **parse(header, options?) → Record<string, string>**: `Cookie` 헤더 파싱
- **serialize(name, value, options?) → string**: `Set-Cookie` 헤더 생성

### CookieOptions

- `path`, `domain`, `secure`, `httpOnly`(serialize 전용), `sameSite`("lax" | "strict" | "none"), `expires: Date`, `maxAge: number(sec)`, `encode`, `decode`

### 환경별 주의

- 브라우저 비존재 환경에서 `get/has/set/remove`는 실제 쿠키 조작을 하지 않으며, `get/has`는 `null/false`를 반환할 수 있습니다.
- 서버/엣지 환경에서는 `parse/serialize` 사용을 권장합니다.

### 라이선스

MIT
