import type { Issue, Product } from '../../types/product'

/** Estoque é opcional, mas, se preenchido, precisa ser um número inteiro de 0 para cima. */
export function checkStock(product: Product): Issue[] {
  const value = product.values.stock
  if (value === '' || /^\d+$/.test(value)) return []

  return [
    {
      row: product.row,
      field: 'stock',
      code: 'invalid_stock',
      message: 'Estoque deve ser um número inteiro, de 0 para cima.',
    },
  ]
}
