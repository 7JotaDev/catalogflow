const VALID_LENGTHS = [8, 12, 13, 14]

/**
 * Confere se um código de barras (EAN-8, UPC-A, EAN-13 ou GTIN-14) é válido.
 *
 * O último dígito é um dígito verificador, calculado a partir dos outros:
 * da direita para a esquerda (sem contar o verificador), os dígitos são
 * multiplicados alternadamente por 3 e por 1, e somados. O verificador é o que
 * falta para essa soma chegar ao próximo múltiplo de 10.
 */
export function isValidEan(code: string): boolean {
  if (!/^\d+$/.test(code) || !VALID_LENGTHS.includes(code.length)) return false

  const digits = code.split('').map(Number)
  const checkDigit = digits.pop() as number

  const sum = digits
    .reverse()
    .reduce((total, digit, index) => total + digit * (index % 2 === 0 ? 3 : 1), 0)

  return (10 - (sum % 10)) % 10 === checkDigit
}
