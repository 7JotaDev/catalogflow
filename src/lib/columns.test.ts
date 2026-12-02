import { describe, expect, it } from 'vitest'
import { mapColumns, toProducts, unmappedHeaders } from './columns'

describe('mapColumns', () => {
  it('reconhece nomes de coluna com acento, espaço e maiúsculas', () => {
    const headers = ['Nome do Produto', 'Código', 'Preço de Venda', 'Qtd', 'EAN', 'Cor']
    expect(mapColumns(headers)).toEqual({ name: 0, sku: 1, price: 2, stock: 3, ean: 4 })
  })

  it('usa a primeira coluna quando duas servem para o mesmo campo', () => {
    expect(mapColumns(['preco', 'valor'])).toEqual({ price: 0 })
  })
})

describe('unmappedHeaders', () => {
  it('lista as colunas que não foram reconhecidas', () => {
    const headers = ['nome', 'cor', 'tamanho']
    expect(unmappedHeaders(headers, mapColumns(headers))).toEqual(['cor', 'tamanho'])
  })
})

describe('toProducts', () => {
  it('monta os produtos com o número da linha original e campos vazios onde falta coluna', () => {
    const products = toProducts([[' Caneca ', 'CAN-01']], { name: 0, sku: 1 })
    expect(products).toEqual([
      {
        row: 2,
        values: {
          name: 'Caneca',
          sku: 'CAN-01',
          price: '',
          stock: '',
          category: '',
          ean: '',
          description: '',
        },
      },
    ])
  })
})
