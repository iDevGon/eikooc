import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useCookie } from "../src/index";

describe("@eikooc/react useCookie", () => {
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
    const { result } = renderHook(() => useCookie("r", { path: "/" }));

    expect(result.current[0]).toBeNull();

    act(() => {
      result.current[1]("value");
    });
    expect(result.current[0]).toBe("value");

    act(() => {
      result.current[2]();
    });
    expect(result.current[0]).toBeNull();
  });
});
