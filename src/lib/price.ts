/**
 * Converte um preço escrito por uma pessoa em centavos (número inteiro).
 *
 * Aceita "49,90", "R$ 1.234,56", "1234.56" e "1.234". Devolve null se não for um número.
 * Trabalhamos em centavos porque números decimais erram contas de dinheiro:
 * em JavaScript, 0.1 + 0.2 dá 0.30000000000000004.
 */
export function parsePriceToCents(value: string): number | null {
  let text = value.replace(/r\$/i, '').replace(/\s/g, '')
  if (text === '') return null

  const lastComma = text.lastIndexOf(',')
  const lastDot = text.lastIndexOf('.')

  if (lastComma !== -1 && lastDot !== -1) {
    // Tem os dois: o que aparece por último é o separador decimal.
    text =
      lastComma > lastDot
        ? text.replace(/\./g, '').replace(',', '.')
        : text.replace(/,/g, '')
  } else if (lastComma !== -1) {
    text = text.replace(',', '.')
  } else if (/^-?\d{1,3}(\.\d{3})+$/.test(text)) {
    // "1.234" ou "12.345.678": no Brasil, ponto sozinho em grupos de 3 é milhar.
    text = text.replace(/\./g, '')
  }

  if (!/^-?\d+(\.\d+)?$/.test(text)) return null
  return Math.round(Number(text) * 100)
}
