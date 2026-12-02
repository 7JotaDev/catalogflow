import type { Issue, IssueCode, Product, ProductField } from '../../types/product'
import { normalizeText } from '../text'

/**
 * Marca todos os produtos que repetem o mesmo valor num campo.
 * A comparação ignora acentos, maiúsculas e espaços extras.
 */
function findDuplicates(
  products: Product[],
  field: ProductField,
  code: IssueCode,
  label: string,
): Issue[] {
  const rowsByValue = new Map<string, number[]>()
  for (const product of products) {
    const key = normalizeText(product.values[field])
    if (key === '') continue
    rowsByValue.set(key, [...(rowsByValue.get(key) ?? []), product.row])
  }

  const issues: Issue[] = []
  for (const rows of rowsByValue.values()) {
    if (rows.length < 2) continue
    for (const row of rows) {
      const others = rows.filter((other) => other !== row)
      const where =
        others.length === 1 ? `na linha ${others[0]}` : `nas linhas ${others.join(', ')}`
      issues.push({ row, field, code, message: `${label} repetido ${where}.` })
    }
  }
  return issues
}

export function checkDuplicates(products: Product[]): Issue[] {
  return [
    ...findDuplicates(products, 'sku', 'duplicate_sku', 'SKU'),
    ...findDuplicates(products, 'name', 'duplicate_name', 'Nome'),
  ]
}
