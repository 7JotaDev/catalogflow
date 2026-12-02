import type { Product, ProductField } from '../types/product'

/**
 * Devolve uma nova lista de produtos, com o campo `field` do produto da linha `row`
 * trocado por `value`. A lista original não é alterada.
 */
export function updateProduct(
  products: Product[],
  row: number,
  field: ProductField,
  value: string,
): Product[] {
  return products.map((product) => {
    if (product.row !== row) {
      return product // não é a linha que queremos: devolve igual
    }
    // é a linha: devolve uma cópia com o campo trocado
    return { ...product, values: { ...product.values, [field]: value } }
  })
}
