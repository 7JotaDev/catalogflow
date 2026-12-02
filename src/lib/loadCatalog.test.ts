import { describe, expect, it } from 'vitest'
import exampleCsv from '../../public/exemplo-produtos.csv?raw'
import { CatalogError, loadCatalog } from './loadCatalog'
import { validateProducts } from './validation'

describe('loadCatalog', () => {
  it('avisa quando falta coluna obrigatória e lista as colunas ignoradas', () => {
    const catalog = loadCatalog('nome;cor\nCaneca;azul\n', 'teste.csv')
    expect(catalog.missingRequired).toEqual(['sku', 'price'])
    expect(catalog.ignoredColumns).toEqual(['cor'])
  })

  it('recusa planilha sem produtos', () => {
    expect(() => loadCatalog('nome;sku;preco\n', 'vazio.csv')).toThrow(CatalogError)
  })

  it('recusa planilha sem nenhuma coluna reconhecida', () => {
    expect(() => loadCatalog('a;b\n1;2\n', 'estranho.csv')).toThrow(CatalogError)
  })
})

describe('planilha de exemplo', () => {
  // Garante que a demonstração continua mostrando todos os tipos de problema.
  it('tem pelo menos um caso de cada regra', () => {
    const catalog = loadCatalog(exampleCsv, 'exemplo-produtos.csv')
    const codes = new Set(validateProducts(catalog.products).map((issue) => issue.code))
    expect([...codes].sort()).toEqual([
      'duplicate_name',
      'duplicate_sku',
      'invalid_ean',
      'invalid_price',
      'invalid_stock',
      'non_positive_price',
      'required',
    ])
  })
})
