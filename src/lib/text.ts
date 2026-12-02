/**
 * Deixa um texto comparável: sem acentos, minúsculo e com espaços simples.
 * "  Caneca  de CERÂMICA " vira "caneca de ceramica".
 */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}
