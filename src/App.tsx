import { useMemo, useState } from 'react'
import { ProductTable } from './components/ProductTable'
import { SummaryBar } from './components/SummaryBar'
import { UploadArea } from './components/UploadArea'
import { decodeCsvBytes, readCsvFile } from './lib/file'
import { CatalogError, loadCatalog, type Catalog } from './lib/loadCatalog'
import { groupIssuesByRow, validateProducts } from './lib/validation'
import { PRODUCT_FIELDS, REQUIRED_FIELDS, type ProductField } from './types/product'
import { updateProduct } from './lib/edit'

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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">CatalogFlow</h1>
        <p className="mt-1 max-w-2xl text-stone-600">
          Confira sua planilha de produtos antes de enviar para a loja virtual ou o
          marketplace. O arquivo é lido no seu navegador e não é enviado para nenhum
          servidor.
        </p>
      </header>

      <main className="space-y-4">
        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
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
            />
            <ProductTable
              products={visibleProducts}
              fields={fields}
              issuesByRow={issuesByRow}
              onEdit={handleEdit}
            />
          </>
        ) : (
          <UploadArea onFile={handleFile} onLoadExample={handleLoadExample} />
        )}
      </main>

      <footer className="mt-12 text-sm text-stone-500">
        Projeto de portfólio de João Abdon ·{' '}
        <a
          href="https://github.com/7JotaDev/catalogflow"
          className="underline hover:text-stone-800"
        >
          código no GitHub
        </a>
      </footer>
    </div>
  )
}
