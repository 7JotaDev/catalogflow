import Papa from 'papaparse'
import { PRODUCT_FIELDS } from '../types/product'
import type { Catalog } from './loadCatalog'

export function toCsv(catalog: Catalog): string {
  const rows = catalog.products.map((product) => {
    const cells = [...catalog.rows[product.row - 2]]
    for (const field of PRODUCT_FIELDS) {
      const column = catalog.mapping[field]
      if (column !== undefined) {
        cells[column] = product.values[field]
      }
    }
    return cells
  })
  return Papa.unparse([catalog.headers, ...rows], { delimiter: catalog.delimiter })
}

export function exportFileName(fileName: string): string {
  return fileName.replace(/\.csv$/i, '') + '-corrigido.csv'
}
