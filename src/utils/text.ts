/**
 * Normalizes text by removing macrons and other diacritics, 
 * replacing them with their standard ASCII equivalents.
 */
export function normalizeText(text: string): string {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
