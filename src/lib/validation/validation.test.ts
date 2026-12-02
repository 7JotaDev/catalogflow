import { describe, expect, it } from 'vitest'
import { checkDuplicates } from './duplicates'
import { checkEan } from './ean'
import { groupIssuesByRow, validateProducts } from './index'
import { checkPrice } from './price'
import { checkRequired } from './required'
import { checkStock } from './stock'
import { makeProduct } from './test-helpers'

describe('checkRequired', () => {
  it('não acusa nada num produto completo', () => {
    expect(checkRequired(makeProduct())).toEqual([])
  })

  it('acusa nome, SKU e preço vazios', () => {
    const issues = checkRequired(makeProduct({ name: '', sku: '', price: '' }))
    expect(issues.map((issue) => issue.field)).toEqual(['name', 'sku', 'price'])
    expect(issues[0].message).toBe('Nome é obrigatório.')
  })

  it('não exige os campos opcionais', () => {
    expect(checkRequired(makeProduct({ stock: '', ean: '', category: '' }))).toEqual([])
  })
})

describe('checkPrice', () => {
  it('aceita preço válido', () => {
    expect(checkPrice(makeProduct({ price: 'R$ 1.299,90' }))).toEqual([])
  })

  it('acusa preço que não é número', () => {
    expect(checkPrice(makeProduct({ price: 'abc' }))[0].code).toBe('invalid_price')
  })

  it('acusa preço zero ou negativo', () => {
    expect(checkPrice(makeProduct({ price: '0' }))[0].code).toBe('non_positive_price')
    expect(checkPrice(makeProduct({ price: '-5,00' }))[0].code).toBe('non_positive_price')
  })

  it('deixa o preço vazio para a regra de obrigatórios', () => {
    expect(checkPrice(makeProduct({ price: '' }))).toEqual([])
  })
})

describe('checkStock', () => {
  it.each(['', '0', '25'])('aceita estoque "%s"', (stock) => {
    expect(checkStock(makeProduct({ stock }))).toEqual([])
  })

  it.each(['dez', '-1', '2,5'])('acusa estoque "%s"', (stock) => {
    expect(checkStock(makeProduct({ stock }))[0].code).toBe('invalid_stock')
  })
})

describe('checkEan', () => {
  it('aceita EAN válido ou vazio', () => {
    expect(checkEan(makeProduct())).toEqual([])
    expect(checkEan(makeProduct({ ean: '' }))).toEqual([])
  })

  it('acusa EAN com dígito verificador errado', () => {
    expect(checkEan(makeProduct({ ean: '2000000000016' }))[0].code).toBe('invalid_ean')
  })
})

describe('checkDuplicates', () => {
  it('marca todos os produtos com o mesmo SKU', () => {
    const products = [
      makeProduct({ sku: 'CAN-01', name: 'A' }, 2),
      makeProduct({ sku: 'can-01 ', name: 'B' }, 3),
      makeProduct({ sku: 'CAN-02', name: 'C' }, 4),
    ]
    const issues = checkDuplicates(products)
    expect(issues.map((issue) => [issue.row, issue.code])).toEqual([
      [2, 'duplicate_sku'],
      [3, 'duplicate_sku'],
    ])
    expect(issues[0].message).toBe('SKU repetido na linha 3.')
  })

  it('considera iguais nomes que só mudam acento e maiúsculas', () => {
    const products = [
      makeProduct({ sku: 'A', name: 'Caneca de Cerâmica' }, 2),
      makeProduct({ sku: 'B', name: 'caneca de  ceramica' }, 3),
      makeProduct({ sku: 'C', name: 'CANECA DE CERÂMICA' }, 4),
    ]
    const issues = checkDuplicates(products)
    expect(issues).toHaveLength(3)
    expect(issues[0].message).toBe('Nome repetido nas linhas 3, 4.')
  })

  it('ignora valores vazios', () => {
    const products = [
      makeProduct({ sku: '' }, 2),
      makeProduct({ sku: '', name: 'Outro' }, 3),
    ]
    expect(checkDuplicates(products)).toEqual([])
  })
})

describe('validateProducts', () => {
  it('junta os problemas de todas as regras, em ordem de linha', () => {
    const products = [
      makeProduct({ price: 'abc' }, 2),
      makeProduct({ sku: 'OUTRO', name: 'Outro produto', ean: '123' }, 3),
    ]
    const issues = validateProducts(products)
    expect(issues.map((issue) => [issue.row, issue.code])).toEqual([
      [2, 'invalid_price'],
      [3, 'invalid_ean'],
    ])
  })

  it('agrupa os problemas por linha', () => {
    const issues = validateProducts([makeProduct({ name: '', price: '0' }, 5)])
    expect(groupIssuesByRow(issues).get(5)).toHaveLength(2)
  })
})
