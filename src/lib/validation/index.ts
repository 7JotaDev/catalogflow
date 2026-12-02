import type { Issue, Product } from '../../types/product'
import { checkDuplicates } from './duplicates'
import { checkEan } from './ean'
import { checkPrice } from './price'
import { checkRequired } from './required'
import { checkStock } from './stock'

/** Regras que olham um produto por vez. */
const ROW_RULES = [checkRequired, checkPrice, checkStock, checkEan]

/** Roda todas as regras e devolve a lista de problemas, ordenada por linha. */
export function validateProducts(products: Product[]): Issue[] {
  const rowIssues = products.flatMap((product) =>
    ROW_RULES.flatMap((rule) => rule(product)),
  )
  return [...rowIssues, ...checkDuplicates(products)].sort((a, b) => a.row - b.row)
}

/** Agrupa os problemas por linha, para a tabela achar rápido os problemas de cada produto. */
export function groupIssuesByRow(issues: Issue[]): Map<number, Issue[]> {
  const byRow = new Map<number, Issue[]>()
  for (const issue of issues) {
    byRow.set(issue.row, [...(byRow.get(issue.row) ?? []), issue])
  }
  return byRow
}
