/** Campos padrão de um produto, na ordem em que aparecem na tabela. */
export const PRODUCT_FIELDS = [
  'name',
  'sku',
  'price',
  'stock',
  'category',
  'ean',
  'description',
] as const

export type ProductField = (typeof PRODUCT_FIELDS)[number]

/** Campos sem os quais o produto não pode ser cadastrado numa loja. */
export const REQUIRED_FIELDS: readonly ProductField[] = ['name', 'sku', 'price']

export const FIELD_LABELS: Record<ProductField, string> = {
  name: 'Nome',
  sku: 'SKU',
  price: 'Preço',
  stock: 'Estoque',
  category: 'Categoria',
  ean: 'EAN',
  description: 'Descrição',
}

/**
 * Um produto como veio da planilha. Os valores ficam em texto de propósito:
 * a validação decide o que é válido, e a exportação devolve exatamente o que o usuário vê.
 */
export interface Product {
  /** Número da linha na planilha original (o cabeçalho é a linha 1). */
  row: number
  values: Record<ProductField, string>
}

export type IssueCode =
  | 'required'
  | 'invalid_price'
  | 'non_positive_price'
  | 'invalid_stock'
  | 'invalid_ean'
  | 'duplicate_sku'
  | 'duplicate_name'

export interface Issue {
  row: number
  field: ProductField
  code: IssueCode
  message: string
}
