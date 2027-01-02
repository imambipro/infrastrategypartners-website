/** Option 2 lives under /option-2/ so both versions can be previewed side by side. */
export const V2 = "/option-2";
export const v2 = (href: string) => (href.startsWith("/") ? `${V2}${href === "/" ? "/" : href}` : href);
