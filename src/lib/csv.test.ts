import { describe, expect, it } from 'vitest'
import { parseCsv } from './csv'

describe('parseCsv', () => {
  it('detecta ponto e vírgula como separador', () => {
    const result = parseCsv('nome;preco\nCaneca;29,90\n')
    expect(result.delimiter).toBe(';')
    expect(result.headers).toEqual(['nome', 'preco'])
    expect(result.rows).toEqual([['Caneca', '29,90']])
  })

  it('detecta vírgula como separador e respeita aspas', () => {
    const result = parseCsv('nome,descricao\nCaneca,"Branca, 300 ml"\n')
    expect(result.delimiter).toBe(',')
    expect(result.rows).toEqual([['Caneca', 'Branca, 300 ml']])
  })

  it('ignora linhas vazias e limpa espaços do cabeçalho', () => {
    const result = parseCsv(' nome ;sku\n\nCaneca;CAN-01\n\n')
    expect(result.headers).toEqual(['nome', 'sku'])
    expect(result.rows).toHaveLength(1)
  })
})
