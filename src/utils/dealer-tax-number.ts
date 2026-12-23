/** Upper-case and drop the spaces, dots and dashes people copy along with the number. */
export const normalizeTaxNumber = (raw: string): string => raw.toUpperCase().replace(/[\s.\-/]/g, '');

/**
 * Same rule as the website:
 * - North Macedonia: 13 digits, with or without the "MK" VAT prefix
 * - Albania (NIPT): letter, 8 digits, letter, with or without "AL"
 */
export const isValidDealerTaxNumber = (raw: string): boolean =>
  /^(?:(?:MK)?\d{13}|(?:AL)?[A-Z]\d{8}[A-Z])$/.test(normalizeTaxNumber(raw));
