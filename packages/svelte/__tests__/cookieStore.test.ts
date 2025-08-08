import { describe, it, expect, beforeEach } from "vitest";
import { get } from "svelte/store";
import { cookieStore } from "../src/index";

describe("@eikooc/svelte cookieStore", () => {
  beforeEach(() => {
    const current = document.cookie;
    if (!current) return;
    for (const pair of current.split("; ")) {
      const idx = pair.indexOf("=");
      const key = idx > -1 ? pair.slice(0, idx) : pair;
      document.cookie = `${key}=; Max-Age=0; Path=/`;
    }
  });

  it("reads, sets and removes cookie", () => {
    const store = cookieStore("s", { path: "/" });
    expect(get(store)).toBeNull();

    store.set("v");
    expect(get(store)).toBe("v");

    store.remove();
    expect(get(store)).toBeNull();
  });

  it("updates value via update when updater returns non-null", () => {
    const store = cookieStore("s", { path: "/" });
    expect(get(store)).toBeNull();

    store.update(() => "a");
    expect(get(store)).toBe("a");

    store.update((cur) => (cur ? cur + "b" : "b"));
    expect(get(store)).toBe("ab");
  });

  it("removes when update returns null", () => {
    const store = cookieStore("s", { path: "/" });
    store.set("x");
    expect(get(store)).toBe("x");

    store.update(() => null);
    expect(get(store)).toBeNull();
  });
});
