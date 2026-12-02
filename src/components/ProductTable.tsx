import {
  FIELD_LABELS,
  type Issue,
  type Product,
  type ProductField,
} from '../types/product'

interface ProductTableProps {
  products: Product[]
  fields: ProductField[]
  issuesByRow: Map<number, Issue[]>
  onEdit: (row: number, field: ProductField, value: string) => void
}

/** Campos que são códigos ou números: fonte monoespaçada e coluna do tamanho do maior valor. */
const MONO_FIELDS = new Set<ProductField>(['sku', 'price', 'stock', 'ean'])

/**
 * Largura mínima dos campos de texto, em "ch" (a largura de um caractere na fonte usada).
 * É pequena de propósito, para a tabela caber na tela. Textos mais compridos aparecem
 * com "…" e inteiros ao passar o mouse ou ao clicar para editar.
 */
const TEXT_MIN_WIDTH: Partial<Record<ProductField, string>> = {
  name: 'min-w-[12ch]',
  category: 'min-w-[8ch]',
  description: 'min-w-[10ch]',
}

/**
 * Quanto da largura da tabela cada coluna de texto tenta ocupar. Assim, o espaço que sobra
 * vai para os textos longos, e as colunas de código ficam só do tamanho necessário.
 */
const COLUMN_SHARE: Partial<Record<ProductField, string>> = {
  name: 'w-[24%]',
  description: 'w-[22%]',
}

/** Quantos caracteres tem o maior valor do campo: no mínimo 5 (cabe "vazio"), no máximo 24. */
function widestValue(products: Product[], field: ProductField): number {
  let widest = 5
  for (const product of products) {
    widest = Math.max(widest, product.values[field].length)
  }
  return Math.min(widest, 24)
}

export function ProductTable({
  products,
  fields,
  issuesByRow,
  onEdit,
}: ProductTableProps) {
  if (products.length === 0) {
    return (
      <p className="rounded-md border border-linha bg-papel p-6 text-center text-texto-2">
        Nenhuma linha para mostrar.
      </p>
    )
  }

  // Códigos e números nunca são cortados: a coluna ganha a largura do maior valor,
  // mais 2 caracteres para o respiro interno do campo.
  // Calculamos uma vez por coluna, e não em cada célula, para tabelas grandes continuarem rápidas.
  const minWidth: Partial<Record<ProductField, string>> = {}
  for (const field of fields) {
    if (MONO_FIELDS.has(field)) {
      minWidth[field] = `${widestValue(products, field) + 2}ch`
    }
  }

  return (
    <div className="overflow-x-auto rounded-md border border-linha bg-papel">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-areia text-[11px] font-semibold tracking-widest text-terra-2 uppercase">
          <tr>
            <th scope="col" className="px-3 py-2.5">
              Linha
            </th>
            {fields.map((field) => (
              <th
                key={field}
                scope="col"
                className={`px-3 py-2.5 ${COLUMN_SHARE[field] ?? ''}`}
              >
                {FIELD_LABELS[field]}
              </th>
            ))}
            <th scope="col" className="w-[20%] px-3 py-2.5">
              Problemas
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const issues = issuesByRow.get(product.row) ?? []
            const hasIssues = issues.length > 0
            const fieldsWithIssue = new Set(issues.map((issue) => issue.field))

            return (
              <tr
                key={product.row}
                className="border-t border-linha align-top hover:bg-areia-clara/70"
              >
                <td
                  className={`px-3 py-2 font-mono text-xs text-texto-2 tabular-nums ${
                    hasIssues ? 'shadow-[inset_3px_0_0_var(--color-terracota)]' : ''
                  }`}
                >
                  {product.row}
                </td>
                {fields.map((field) => {
                  const value = product.values[field]
                  const hasIssue = fieldsWithIssue.has(field)
                  return (
                    <td
                      key={field}
                      title={value}
                      className={`px-2 py-1.5 ${
                        hasIssue ? 'bg-terracota-claro font-medium text-erro' : ''
                      } ${MONO_FIELDS.has(field) ? 'font-mono text-[13px]' : ''}`}
                    >
                      <input
                        defaultValue={value}
                        placeholder="vazio"
                        aria-label={`${FIELD_LABELS[field]} da linha ${product.row}`}
                        aria-invalid={hasIssue}
                        onBlur={(event) => {
                          if (event.target.value !== value)
                            onEdit(product.row, field, event.target.value)
                        }}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') event.currentTarget.blur()
                        }}
                        style={{ minWidth: minWidth[field] }}
                        className={`w-full truncate rounded-sm bg-transparent px-1 py-0.5 outline-none placeholder:text-texto-2 placeholder:italic focus:bg-white focus:ring-2 focus:ring-laranja ${TEXT_MIN_WIDTH[field] ?? ''}`}
                      />
                    </td>
                  )
                })}
                <td className="px-3 py-2">
                  <div className="min-w-[14ch]">
                    {hasIssues ? (
                      <ul className="space-y-0.5 text-erro">
                        {issues.map((issue) => (
                          <li key={`${issue.field}-${issue.code}`}>{issue.message}</li>
                        ))}
                      </ul>
                    ) : (
                      <span className="font-semibold text-verde">OK</span>
                    )}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
