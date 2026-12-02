import { describe, expect, it } from 'vitest'
import { updateProduct } from './edit'
import { exportFileName, toCsv } from './export'
import { loadCatalog } from './loadCatalog'

describe('toCsv', () => {
  it('devolve o mesmo cabeçalho, as mesmas colunas e o mesmo separador', () => {
    const catalog = loadCatalog('Nome;SKU;Preço;Cor\nCaneca;CAN-1;29,90;azul\n', 'p.csv')

    expect(toCsv(catalog)).toBe('Nome;SKU;Preço;Cor\r\nCaneca;CAN-1;29,90;azul')
  })

  it('usa o valor editado no lugar do antigo', () => {
    const catalog = loadCatalog('nome;sku;preco\nCaneca;CAN-1;abc\n', 'p.csv')
    const products = updateProduct(catalog.products, 2, 'price', '29,90')

    expect(toCsv({ ...catalog, products })).toBe('nome;sku;preco\r\nCaneca;CAN-1;29,90')
  })

  it('coloca aspas no valor que contém o separador', () => {
    const catalog = loadCatalog('nome,sku,preco\nCaneca,CAN-1,abc\n', 'p.csv')
    const products = updateProduct(catalog.products, 2, 'price', '29,90')

    expect(toCsv({ ...catalog, products })).toBe('nome,sku,preco\r\nCaneca,CAN-1,"29,90"')
  })
})

describe('exportFileName', () => {
  it('acrescenta -corrigido antes do .csv', () => {
    expect(exportFileName('produtos.csv')).toBe('produtos-corrigido.csv')
  })
})
