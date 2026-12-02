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
    <div
      onDragOver={(event) => {
        event.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`rounded-xl border-2 border-dashed px-6 py-14 text-center transition-colors ${
        dragging ? 'border-emerald-600 bg-emerald-50' : 'border-stone-300 bg-white'
      }`}
    >
      <p className="text-lg font-semibold">Arraste a planilha de produtos para cá</p>
      <p className="mt-1 text-sm text-stone-600">
        Arquivo CSV, separado por vírgula ou ponto e vírgula.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <label className="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-emerald-700">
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
          className="rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-stone-100"
        >
          Usar planilha de exemplo
        </button>
      </div>
    </div>
  )
}
