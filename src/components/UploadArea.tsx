import { useState, type DragEvent } from 'react'

interface UploadAreaProps {
  onFile: (file: File) => void
  onLoadExample: () => void
}

export function UploadArea({ onFile, onLoadExample }: UploadAreaProps) {
  const [dragging, setDragging] = useState(false)

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setDragging(false)
    const file = event.dataTransfer.files[0]
    if (file) onFile(file)
  }

  return (
    <div className="rounded-md border border-linha bg-papel p-3 shadow-[0_1px_0_var(--color-linha)]">
      <div
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center rounded-sm border-2 border-dashed px-6 py-14 text-center transition-colors ${
          dragging
            ? 'border-terracota bg-terracota-claro'
            : 'border-terracota/35 bg-areia-clara/60'
        }`}
      >
        <p className="font-display text-lg font-semibold">
          Arraste o arquivo CSV para cá
        </p>
        <p className="mt-1 text-sm text-texto-2">ou escolha no seu computador</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <label className="cursor-pointer rounded-sm bg-terracota-escuro px-5 py-2.5 text-sm font-semibold text-papel transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-laranja hover:bg-terra">
            Escolher arquivo
            <input
              type="file"
              accept=".csv,text/csv"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) onFile(file)
                event.target.value = ''
              }}
            />
          </label>
          <button
            type="button"
            onClick={onLoadExample}
            className="rounded-sm border border-terra/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-terra hover:bg-areia"
          >
            Usar planilha de exemplo
          </button>
        </div>
      </div>

      <p className="px-2 pt-3 text-xs text-texto-2">
        Separado por vírgula ou ponto e vírgula. Arquivos em UTF-8 ou no padrão do Excel.
      </p>
    </div>
  )
}
