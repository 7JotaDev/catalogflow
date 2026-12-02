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
}

export function ProductTable({ products, fields, issuesByRow }: ProductTableProps) {
  if (products.length === 0) {
    return (
      <p className="rounded-xl border border-stone-200 bg-white p-6 text-center text-stone-600">
        Nenhuma linha para mostrar.
      </p>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-stone-100 text-xs font-semibold tracking-wide text-stone-600 uppercase">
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
            const fieldsWithIssue = new Set(issues.map((issue) => issue.field))

            return (
              <tr
                key={product.row}
                className={`border-t border-stone-200 align-top ${issues.length > 0 ? 'bg-red-50/40' : ''}`}
              >
                <td className="px-3 py-2 text-stone-500 tabular-nums">{product.row}</td>
                {fields.map((field) => {
                  const value = product.values[field]
                  const hasIssue = fieldsWithIssue.has(field)
                  return (
                    <td
                      key={field}
                      title={value}
                      className={`max-w-44 truncate px-3 py-2 ${
                        hasIssue ? 'bg-red-100 font-medium text-red-900' : ''
                      }`}
                    >
                      {value === '' ? (
                        <span className="text-stone-400">vazio</span>
                      ) : (
                        value
                      )}
                    </td>
                  )
                })}
                <td className="max-w-72 min-w-60 px-3 py-2">
                  {issues.length === 0 ? (
                    <span className="text-emerald-700">OK</span>
                  ) : (
                    <ul className="space-y-0.5 text-red-800">
                      {issues.map((issue) => (
                        <li key={`${issue.field}-${issue.code}`}>{issue.message}</li>
                      ))}
                    </ul>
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
