import { CookieOptions } from '@eikooc/core';
export { CookieOptions } from '@eikooc/core';

declare function useCookie(name: string, options?: CookieOptions): readonly [
    string | null,
    (value: string, opts?: CookieOptions) => void,
    () => void
];

export { useCookie };
