/**
 * Vitest 5 type bridge for `@testing-library/jest-dom` (D-09 accessibility tests).
 *
 * Why this file exists:
 * - `@testing-library/jest-dom` 6.9.x still augments the older single-parameter shape
 *   `Assertion<T>`; Vitest 5 declares `Assertion<R, T>` (result + actual value).
 *   Importing `@testing-library/jest-dom/vitest` directly would therefore fail with
 *   TS2428 (identical type parameters required) and leave the matchers untyped.
 * - Runtime registration happens once, in the root `vitest.setup.ts`
 *   (`import '@testing-library/jest-dom/vitest'`). This declaration only restores the
 *   type surface, with the type parameters Vitest 5 actually uses, so assertions such as
 *   `expect(el).toBeInTheDocument()` are checked instead of reported as TS2339.
 */
import type { TestingLibraryMatchers } from '@testing-library/jest-dom/matchers';

/**
 * Bridge internals only — the three disables below are deliberate:
 * - `no-unused-vars`: `R` must stay in the parameter list for the interface to merge with
 *   Vitest 5's two-parameter `Assertion<R, T>` (TS2428 otherwise), even though Testing
 *   Library's matchers never reference it.
 * - `no-explicit-any`: the matcher generics are contravariant in the expected type, so
 *   `unknown` would reject valid assertions; `any` is the correct bound here.
 * - `no-empty-object-type`: these are declaration-merge anchors, not empty value objects.
 */
/* eslint-disable @typescript-eslint/no-empty-object-type, @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars */
declare module 'vitest' {
  interface Assertion<
    R extends void | Promise<void> = void,
    T = unknown,
  > extends TestingLibraryMatchers<any, T> {}

  interface AsymmetricMatchersContaining extends TestingLibraryMatchers<any, any> {}
}
/* eslint-enable @typescript-eslint/no-empty-object-type, @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars */
