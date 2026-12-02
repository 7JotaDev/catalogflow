import type { Issue, Product } from '../../types/product'
import { isValidEan } from '../ean'

/** EAN é opcional, mas, se preenchido, precisa ter o dígito verificador correto. */
export function checkEan(product: Product): Issue[] {
  const value = product.values.ean
  if (value === '' || isValidEan(value)) return []

  return [
    {
      row: product.row,
      field: 'ean',
      code: 'invalid_ean',
      message: 'EAN inválido: confira o tamanho e o dígito verificador.',
    },
  ]
}
