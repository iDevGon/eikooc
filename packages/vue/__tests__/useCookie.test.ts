import { describe, it, expect, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick } from "vue";
import { useCookie } from "../src/index";

describe("@eikooc/vue useCookie", () => {
  beforeEach(() => {
    const current = document.cookie;
    if (!current) return;
    for (const pair of current.split("; ")) {
      const idx = pair.indexOf("=");
      const key = idx > -1 ? pair.slice(0, idx) : pair;
      document.cookie = `${key}=; Max-Age=0; Path=/`;
    }
  });

  it("reads, sets and removes cookie", async () => {
    const wrapper = mount(
      defineComponent({
        name: "UseCookieHost",
        setup() {
          const cookie = useCookie("v", { path: "/" });
          return { cookie };
        },
        template: "<div />",
      })
    );

    expect(wrapper.vm.cookie.value.value).toBeNull();

    wrapper.vm.cookie.set("hello");
    await nextTick();
    expect(wrapper.vm.cookie.value.value).toBe("hello");

    wrapper.vm.cookie.remove();
    await nextTick();
    expect(wrapper.vm.cookie.value.value).toBeNull();
  });
});
