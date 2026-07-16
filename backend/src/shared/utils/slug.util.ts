/**
 * Generates a URL-friendly slug from a string.
 * Removes accents, special characters, and replaces spaces with hyphens.
 */
export function generateSlug(text: string): string {
  return text
    .toString()
    .normalize('NFD')                   // Decompose accented characters
    .replace(/[\u0300-\u036f]/g, '')    // Remove diacritical marks
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')      // Remove non-alphanumeric characters
    .replace(/[\s_]+/g, '-')            // Replace spaces/underscores with hyphens
    .replace(/-+/g, '-')               // Collapse multiple hyphens
    .replace(/^-+|-+$/g, '');          // Remove leading/trailing hyphens
}
