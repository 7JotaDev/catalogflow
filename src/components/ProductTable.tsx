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

/** Campos que são códigos ou números: ficam em fonte monoespaçada, mais fácil de comparar. */
const MONO_FIELDS = new Set<ProductField>(['sku', 'price', 'stock', 'ean'])

/** Largura mínima de cada coluna: textos longos ganham mais espaço que números curtos. */
const COLUMN_WIDTH: Record<ProductField, string> = {
  name: 'min-w-52',
  sku: 'min-w-24',
  price: 'min-w-20',
  stock: 'min-w-16',
  category: 'min-w-24',
  ean: 'min-w-36',
  description: 'min-w-48',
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

  return (
    <div className="overflow-x-auto rounded-md border border-linha bg-papel">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-areia text-[11px] font-semibold tracking-[0.1em] text-terra-2 uppercase">
          <tr>
            <th scope="col" className="px-3 py-2.5">
              Linha
            </th>
            {fields.map((field) => (
              <th key={field} scope="col" className="px-3 py-2.5">
                {FIELD_LABELS[field]}
              </th>
            ))}
            <th scope="col" className="px-3 py-2.5">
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
                      className={`px-2 py-1.5 ${COLUMN_WIDTH[field]} ${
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
                        className="w-full truncate rounded-sm bg-transparent px-1 py-0.5 outline-none placeholder:text-texto-2 placeholder:italic focus:bg-white focus:ring-2 focus:ring-laranja"
                      />
                    </td>
                  )
                })}
                <td className="max-w-72 min-w-60 px-3 py-2">
                  {hasIssues ? (
                    <ul className="space-y-0.5 text-erro">
                      {issues.map((issue) => (
                        <li key={`${issue.field}-${issue.code}`}>{issue.message}</li>
                      ))}
                    </ul>
                  ) : (
                    <span className="font-semibold text-verde">OK</span>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
