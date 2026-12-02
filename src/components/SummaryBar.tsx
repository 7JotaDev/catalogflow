import { FIELD_LABELS } from '../types/product'
import type { Catalog } from '../lib/loadCatalog'

interface SummaryBarProps {
  catalog: Catalog
  issueCount: number
  rowsWithIssues: number
  onlyProblems: boolean
  onToggleOnlyProblems: (value: boolean) => void
  onReset: () => void
  onExport: () => void
}

interface StatProps {
  label: string
  value: number
  tone?: 'default' | 'problem' | 'ok'
}

const TONES = {
  default: 'text-terra',
  problem: 'text-terracota-escuro',
  ok: 'text-verde',
}

function Stat({ label, value, tone = 'default' }: StatProps) {
  return (
    <div className="px-4 py-3">
      <dt className="text-xs font-semibold tracking-widest text-texto-2 uppercase">
        {label}
      </dt>
      <dd
        className={`mt-1 font-display text-3xl font-semibold tabular-nums ${TONES[tone]}`}
      >
        {value}
      </dd>
    </div>
  )
}

export function SummaryBar({
  catalog,
  issueCount,
  rowsWithIssues,
  onlyProblems,
  onToggleOnlyProblems,
  onReset,
  onExport,
}: SummaryBarProps) {
  const total = catalog.products.length
  const filterButton = (active: boolean) =>
    `px-3 py-1.5 text-sm font-semibold transition-colors ${
      active ? 'bg-terra text-areia' : 'text-terra hover:bg-areia'
    }`

  return (
    <section className="space-y-3">
      <div className="rounded-md border border-linha bg-papel">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-linha px-4 py-3">
          <p className="font-mono text-sm text-texto-2">{catalog.fileName}</p>
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filtrar linhas"
              className="flex overflow-hidden rounded-sm border border-terra/25"
            >
              <button
                type="button"
                aria-pressed={!onlyProblems}
                onClick={() => onToggleOnlyProblems(false)}
                className={filterButton(!onlyProblems)}
              >
                Todas as linhas
              </button>
              <button
                type="button"
                aria-pressed={onlyProblems}
                onClick={() => onToggleOnlyProblems(true)}
                className={filterButton(onlyProblems)}
              >
                Só com problema
              </button>
            </div>
            <button
              type="button"
              onClick={onExport}
              className="rounded-sm bg-terracota-escuro px-4 py-1.5 text-sm font-semibold text-papel transition-colors hover:bg-terra"
            >
              Exportar CSV
            </button>
            <button
              type="button"
              onClick={onReset}
              className="text-sm font-semibold text-terracota-escuro underline-offset-4 hover:underline"
            >
              Trocar arquivo
            </button>
          </div>
        </div>

        <dl className="grid grid-cols-2 divide-linha sm:grid-cols-4 sm:divide-x">
          <Stat label="Produtos" value={total} />
          <Stat label="Com problema" value={rowsWithIssues} tone="problem" />
          <Stat label="Problemas" value={issueCount} tone="problem" />
          <Stat label="Sem problema" value={total - rowsWithIssues} tone="ok" />
        </dl>
      </div>

      {catalog.missingRequired.length > 0 && (
        <p className="rounded-sm border border-laranja/50 bg-laranja-claro px-4 py-3 text-sm">
          A planilha não tem coluna para{' '}
          <strong>
            {catalog.missingRequired.map((field) => FIELD_LABELS[field]).join(', ')}
          </strong>
          . Esses campos são obrigatórios, então todas as linhas ficam marcadas.
        </p>
      )}

      {catalog.ignoredColumns.length > 0 && (
        <p className="text-sm text-texto-2">
          Colunas não reconhecidas (não são conferidas, mas continuam no CSV exportado):{' '}
          {catalog.ignoredColumns.join(', ')}.
        </p>
      )}
    </section>
  )
}
