import type { Issue, Product } from '../../types/product'
import { parsePriceToCents } from '../price'

/** O preço precisa ser um número maior que zero. Preço vazio é tratado em checkRequired. */
export function checkPrice(product: Product): Issue[] {
  const value = product.values.price
  if (value === '') return []

  const cents = parsePriceToCents(value)
  if (cents === null) {
    return [
      {
        row: product.row,
        field: 'price',
        code: 'invalid_price',
        message: 'Preço não é um número.',
      },
    ]
  }
  if (cents <= 0) {
    return [
      {
        row: product.row,
        field: 'price',
        code: 'non_positive_price',
        message: 'Preço deve ser maior que zero.',
      },
    ]
  }
  return []
}
