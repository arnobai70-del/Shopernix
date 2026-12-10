import { notFound } from 'next/navigation';

/**
 * Any path under a valid locale that has no page yet renders the locale 404 instead of a
 * blank route. Wave 1 replaces these with the real screens from DESIGN_TRACEABILITY.md.
 */
export default function CatchAllPage(): never {
  notFound();
}
