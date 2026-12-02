/**
 * Converte os bytes do arquivo em texto.
 *
 * Planilhas salvas pelo Excel no Brasil costumam usar a codificação Windows-1252, e não UTF-8.
 * Se lermos esse arquivo como UTF-8, "Preço" vira "Pre�o". Por isso tentamos UTF-8 primeiro
 * e, se os bytes não forem UTF-8 válido, usamos Windows-1252.
 */
export function decodeCsvBytes(bytes: Uint8Array): string {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    return new TextDecoder('windows-1252').decode(bytes)
  }
}

export async function readCsvFile(file: File): Promise<string> {
  const buffer = await file.arrayBuffer()
  return decodeCsvBytes(new Uint8Array(buffer))
}
