/** Joins class names, dropping falsey values (tiny local alternative to clsx). */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}
