import { describe, it, expect, beforeEach } from "vitest";
import { get, set, remove, parse, serialize } from "../src/index";

describe("@eikooc/core", () => {
  beforeEach(() => {
    // 기존 쿠키 정리
    const current = document.cookie;
    if (!current) return;
    for (const pair of current.split("; ")) {
      const idx = pair.indexOf("=");
      const key = idx > -1 ? pair.slice(0, idx) : pair;
      document.cookie = `${key}=; Max-Age=0; Path=/`;
    }
  });

  it("set/get/has/remove basic flow", () => {
    set("a", "1");
    expect(get("a")).toBe("1");

    set("b", "hello world");
    expect(get("b")).toBe("hello world");

    remove("a");
    expect(get("a")).toBeNull();
  });

  it("set with options should reflect in document.cookie string", () => {
    set("x", "v", { path: "/", secure: true, sameSite: "lax", maxAge: 10 });
    expect(document.cookie).toContain("x=");
  });

  it("parse should read Cookie header string", () => {
    const obj = parse("a=1; b=hello%20world");
    expect(obj.a).toBe("1");
    expect(obj.b).toBe("hello world");
  });

  it("serialize should create Set-Cookie string", () => {
    const s = serialize("token", "abc", {
      httpOnly: true,
      secure: true,
      path: "/",
      sameSite: "lax",
    });
    expect(s).toContain("token=");
    expect(s).toContain("HttpOnly");
    expect(s).toContain("Secure");
    expect(s).toContain("Path=/");
  });
});
