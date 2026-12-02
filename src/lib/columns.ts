import { PRODUCT_FIELDS, type Product, type ProductField } from '../types/product'
import { normalizeText } from './text'

/**
 * Nomes de coluna que reconhecemos para cada campo. Comparamos sem acentos,
 * sem espaços e sem pontuação, então "Preço de venda" e "preco_venda" dão no mesmo.
 */
const COLUMN_ALIASES: Record<ProductField, string[]> = {
  name: ['nome', 'nomedoproduto', 'produto', 'titulo', 'name', 'productname', 'title'],
  sku: ['sku', 'codigo', 'cod', 'codigointerno', 'referencia', 'ref'],
  price: ['preco', 'precodevenda', 'precovenda', 'valor', 'price'],
  stock: ['estoque', 'quantidade', 'qtd', 'saldo', 'stock', 'qty'],
  category: ['categoria', 'departamento', 'category'],
  ean: ['ean', 'ean13', 'gtin', 'codigodebarras', 'barcode'],
  description: ['descricao', 'description', 'desc'],
}

export type ColumnMapping = Partial<Record<ProductField, number>>

function headerKey(header: string): string {
  return normalizeText(header).replace(/[^a-z0-9]/g, '')
}

/** Descobre em qual coluna da planilha está cada campo do produto. */
export function mapColumns(headers: string[]): ColumnMapping {
  const mapping: ColumnMapping = {}
  headers.forEach((header, index) => {
    const key = headerKey(header)
    for (const field of PRODUCT_FIELDS) {
      if (mapping[field] === undefined && COLUMN_ALIASES[field].includes(key)) {
        mapping[field] = index
        break
      }
    }
  })
  return mapping
}

/** Cabeçalhos que não correspondem a nenhum campo conhecido. */
export function unmappedHeaders(headers: string[], mapping: ColumnMapping): string[] {
  const used = new Set(Object.values(mapping))
  return headers.filter((header, index) => header !== '' && !used.has(index))
}

/** Transforma as linhas da planilha em produtos, usando o mapeamento de colunas. */
export function toProducts(rows: string[][], mapping: ColumnMapping): Product[] {
  return rows.map((cells, index) => {
    const values = {} as Record<ProductField, string>
    for (const field of PRODUCT_FIELDS) {
      const column = mapping[field]
      values[field] = column === undefined ? '' : (cells[column] ?? '').trim()
    }
    // +2 porque a linha 1 é o cabeçalho e o índice começa em 0.
    return { row: index + 2, values }
  })
}
