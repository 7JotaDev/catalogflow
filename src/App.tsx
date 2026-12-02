import { useMemo, useState } from 'react'
import { Intro } from './components/Intro'
import { ProductTable } from './components/ProductTable'
import { SummaryBar } from './components/SummaryBar'
import { UploadArea } from './components/UploadArea'
import { decodeCsvBytes, readCsvFile } from './lib/file'
import { CatalogError, loadCatalog, type Catalog } from './lib/loadCatalog'
import { groupIssuesByRow, validateProducts } from './lib/validation'
import { PRODUCT_FIELDS, REQUIRED_FIELDS, type ProductField } from './types/product'
import { updateProduct } from './lib/edit'
import { exportFileName, toCsv } from './lib/export'
import { downloadCsv } from './lib/download'

const EXAMPLE_FILE = 'exemplo-produtos.csv'

export default function App() {
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [onlyProblems, setOnlyProblems] = useState(false)

  // Os problemas são calculados a partir dos produtos. Se os produtos mudarem
  // (por exemplo, quando a edição existir), a validação roda de novo sozinha.
  const issues = useMemo(
    () => (catalog ? validateProducts(catalog.products) : []),
    [catalog],
  )
  const issuesByRow = useMemo(() => groupIssuesByRow(issues), [issues])

  function openText(text: string, fileName: string) {
    try {
      setCatalog(loadCatalog(text, fileName))
      setError(null)
      setOnlyProblems(false)
    } catch (err) {
      setCatalog(null)
      setError(
        err instanceof CatalogError ? err.message : 'Não foi possível ler o arquivo.',
      )
    }
  }

  function handleEdit(row: number, field: ProductField, value: string) {
    setCatalog((current) =>
      current
        ? { ...current, products: updateProduct(current.products, row, field, value) }
        : current,
    )
  }

  function handleExport() {
    if (catalog) {
      downloadCsv(toCsv(catalog), exportFileName(catalog.fileName))
    }
  }

  async function handleFile(file: File) {
    try {
      openText(await readCsvFile(file), file.name)
    } catch {
      setError('Não foi possível abrir o arquivo.')
    }
  }

  async function handleLoadExample() {
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}${EXAMPLE_FILE}`)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const bytes = new Uint8Array(await response.arrayBuffer())
      openText(decodeCsvBytes(bytes), EXAMPLE_FILE)
    } catch {
      setError('Não foi possível carregar a planilha de exemplo.')
    }
  }

  const fields = catalog
    ? PRODUCT_FIELDS.filter(
        (field) =>
          catalog.mapping[field] !== undefined || REQUIRED_FIELDS.includes(field),
      )
    : []
  const visibleProducts = catalog
    ? catalog.products.filter((product) => !onlyProblems || issuesByRow.has(product.row))
    : []

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-terra text-areia">
        <div className="mx-auto flex max-w-[100rem] items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <p className="font-display text-xl font-semibold tracking-tight">
            CatalogFlow
            <span className="ml-3 hidden text-xs font-normal tracking-[0.14em] text-areia-escura uppercase sm:inline">
              por Raiz Digital
            </span>
          </p>
          <a
            href="https://github.com/7JotaDev/catalogflow"
            className="text-sm text-areia-escura underline-offset-4 hover:text-laranja hover:underline"
          >
            <span className="hidden sm:inline">Código no </span>GitHub
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[100rem] flex-1 space-y-6 px-4 py-8 sm:px-6 sm:py-12">
        {error && (
          <p
            role="alert"
            className="rounded-sm border border-terracota/50 bg-terracota-claro px-4 py-3 text-sm text-erro"
          >
            {error}
          </p>
        )}

        {catalog ? (
          <>
            <SummaryBar
              catalog={catalog}
              issueCount={issues.length}
              rowsWithIssues={issuesByRow.size}
              onlyProblems={onlyProblems}
              onToggleOnlyProblems={setOnlyProblems}
              onReset={() => setCatalog(null)}
              onExport={handleExport}
            />
            <ProductTable
              products={visibleProducts}
              fields={fields}
              issuesByRow={issuesByRow}
              onEdit={handleEdit}
            />
          </>
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
            <Intro />
            <UploadArea onFile={handleFile} onLoadExample={handleLoadExample} />
          </div>
        )}
      </main>

      <footer className="border-t border-linha">
        <div className="mx-auto flex max-w-[100rem] flex-wrap justify-between gap-2 px-4 py-6 text-sm text-texto-2 sm:px-6">
          <p>CatalogFlow é um projeto da Raiz Digital, feito em Salvador (BA).</p>
          <a
            href="https://raizdigital71.netlify.app"
            className="font-semibold text-terracota-escuro underline-offset-4 hover:underline"
          >
            raizdigital71.netlify.app
          </a>
        </div>
      </footer>
    </div>
  )
}
