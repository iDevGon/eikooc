import * as vue from 'vue';
import { CookieOptions } from '@eikooc/core';
export { CookieOptions } from '@eikooc/core';

declare function useCookie(name: string, options?: CookieOptions): {
    readonly value: vue.Ref<string | null, string | null>;
    readonly set: (newValue: string, setOptions?: CookieOptions) => void;
    readonly remove: () => void;
};

export { useCookie };
