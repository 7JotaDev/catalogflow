import Papa from 'papaparse'

export interface ParsedCsv {
  headers: string[]
  rows: string[][]
  delimiter: string
}

/**
 * Lê o texto de um CSV e separa cabeçalho e linhas.
 * O Papa Parse descobre sozinho se o separador é vírgula, ponto e vírgula ou tabulação.
 */
export function parseCsv(text: string): ParsedCsv {
  const result = Papa.parse<string[]>(text, {
    skipEmptyLines: 'greedy',
    delimitersToGuess: [';', ',', '\t', '|'],
  })

  const [headerRow = [], ...rows] = result.data
  return {
    headers: headerRow.map((header) => header.trim()),
    rows,
    delimiter: result.meta.delimiter,
  }
}
