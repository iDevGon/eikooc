import { Writable } from 'svelte/store';
import { CookieOptions } from '@eikooc/core';
export { CookieOptions } from '@eikooc/core';

declare function cookieStore(name: string, options?: CookieOptions): Writable<string | null> & {
    remove: () => void;
};

export { cookieStore };
