import { describe, expect, it } from 'vitest'
import { decodeCsvBytes } from './file'

describe('decodeCsvBytes', () => {
  it('lê arquivos em UTF-8', () => {
    const bytes = new TextEncoder().encode('Preço;Descrição')
    expect(decodeCsvBytes(bytes)).toBe('Preço;Descrição')
  })

  it('remove a marca BOM que o Excel coloca no início do UTF-8', () => {
    const bytes = new Uint8Array([0xef, 0xbb, 0xbf, ...new TextEncoder().encode('nome')])
    expect(decodeCsvBytes(bytes)).toBe('nome')
  })

  it('lê arquivos em Windows-1252, o padrão do Excel no Brasil', () => {
    // "Preço" em Windows-1252: o "ç" é o byte 0xE7, que não é UTF-8 válido sozinho.
    const bytes = new Uint8Array([0x50, 0x72, 0x65, 0xe7, 0x6f])
    expect(decodeCsvBytes(bytes)).toBe('Preço')
  })
})
