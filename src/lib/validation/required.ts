import {
  FIELD_LABELS,
  REQUIRED_FIELDS,
  type Issue,
  type Product,
} from '../../types/product'

/** Campos obrigatórios (nome, SKU e preço) não podem ficar vazios. */
export function checkRequired(product: Product): Issue[] {
  return REQUIRED_FIELDS.filter((field) => product.values[field] === '').map((field) => ({
    row: product.row,
    field,
    code: 'required',
    message: `${FIELD_LABELS[field]} é obrigatório.`,
  }))
}
