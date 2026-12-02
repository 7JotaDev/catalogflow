import type { Product, ProductField } from '../../types/product'

/** Cria um produto válido para os testes, trocando só os campos informados. */
export function makeProduct(
  overrides: Partial<Record<ProductField, string>> = {},
  row = 2,
): Product {
  return {
    row,
    values: {
      name: 'Caneca de cerâmica 300 ml',
      sku: 'CAN-300',
      price: '29,90',
      stock: '10',
      category: 'Cozinha',
      ean: '2000000000015',
      description: 'Caneca branca',
      ...overrides,
    },
  }
}
