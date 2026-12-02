import { REQUIRED_FIELDS, type Product, type ProductField } from '../types/product'
import { mapColumns, toProducts, unmappedHeaders, type ColumnMapping } from './columns'
import { parseCsv } from './csv'

export interface Catalog {
  fileName: string
  delimiter: string
  headers: string[]
  rows: string[][]
  mapping: ColumnMapping
  products: Product[]
  /** Colunas da planilha que não reconhecemos e que ficam de fora. */
  ignoredColumns: string[]
  /** Campos obrigatórios que não têm coluna na planilha. */
  missingRequired: ProductField[]
}

export class CatalogError extends Error {}

/** Junta as etapas: texto do CSV → colunas reconhecidas → lista de produtos. */
export function loadCatalog(text: string, fileName: string): Catalog {
  const { headers, rows, delimiter } = parseCsv(text)
  if (rows.length === 0) {
    throw new CatalogError('A planilha não tem nenhum produto abaixo do cabeçalho.')
  }

  const mapping = mapColumns(headers)
  if (Object.keys(mapping).length === 0) {
    throw new CatalogError(
      'Não reconhecemos nenhuma coluna. Confira se a primeira linha tem nomes como Nome, SKU e Preço.',
    )
  }

  return {
    fileName,
    delimiter,
    headers,
    rows,
    mapping,
    products: toProducts(rows, mapping),
    ignoredColumns: unmappedHeaders(headers, mapping),
    missingRequired: REQUIRED_FIELDS.filter((field) => mapping[field] === undefined),
  }
}
