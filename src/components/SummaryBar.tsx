import { FIELD_LABELS } from '../types/product'
import type { Catalog } from '../lib/loadCatalog'

interface SummaryBarProps {
  catalog: Catalog
  issueCount: number
  rowsWithIssues: number
  onlyProblems: boolean
  onToggleOnlyProblems: (value: boolean) => void
  onReset: () => void
}

function plural(count: number, singular: string, pluralForm: string) {
  return `${count} ${count === 1 ? singular : pluralForm}`
}

export function SummaryBar({
  catalog,
  issueCount,
  rowsWithIssues,
  onlyProblems,
  onToggleOnlyProblems,
  onReset,
}: SummaryBarProps) {
  const total = catalog.products.length

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white p-4">
        <div>
          <p className="text-sm text-stone-600">{catalog.fileName}</p>
          <p className="text-lg font-semibold">
            {plural(total, 'produto', 'produtos')}
            {' · '}
            {issueCount === 0 ? (
              <span className="text-emerald-700">nenhum problema encontrado</span>
            ) : (
              <span className="text-red-700">
                {plural(rowsWithIssues, 'com problema', 'com problema')} (
                {plural(issueCount, 'problema', 'problemas')})
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={onlyProblems}
              onChange={(event) => onToggleOnlyProblems(event.target.checked)}
              className="size-4 accent-emerald-700"
            />
            Mostrar só linhas com problema
          </label>
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-semibold hover:bg-stone-100"
          >
            Trocar arquivo
          </button>
        </div>
      </div>

      {catalog.missingRequired.length > 0 && (
        <p className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          A planilha não tem coluna para:{' '}
          <strong>
            {catalog.missingRequired.map((field) => FIELD_LABELS[field]).join(', ')}
          </strong>
          . Esses campos são obrigatórios, então todas as linhas ficam marcadas.
        </p>
      )}

      {catalog.ignoredColumns.length > 0 && (
        <p className="text-sm text-stone-600">
          Colunas não reconhecidas, deixadas de fora: {catalog.ignoredColumns.join(', ')}.
        </p>
      )}
    </section>
  )
}
