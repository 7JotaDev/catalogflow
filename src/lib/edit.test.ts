import { describe, expect, it } from 'vitest'
import { updateProduct } from './edit'
import { makeProduct } from './validation/test-helpers'

describe('updateProduct', () => {
  it('troca o valor do campo no produto da linha informada', () => {
    const products = [
      makeProduct({ price: '10,00' }, 2),
      makeProduct({ price: '20,00' }, 3),
    ]

    const result = updateProduct(products, 3, 'price', '25,00')

    expect(result[1].values.price).toBe('25,00')
  })

  it('não altera os outros produtos', () => {
    const products = [
      makeProduct({ price: '10,00' }, 2),
      makeProduct({ price: '20,00' }, 3),
    ]

    const result = updateProduct(products, 3, 'price', '25,00')

    expect(result[0].values.price).toBe('10,00')
  })

  it('não altera a lista original', () => {
    const products = [
      makeProduct({ price: '10,00' }, 2),
      makeProduct({ price: '20,00' }, 3),
    ]

    updateProduct(products, 3, 'price', '25,00')

    expect(products[1].values.price).toBe('20,00')
  })
})
