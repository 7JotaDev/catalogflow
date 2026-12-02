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
    // Monte a mesma lista do teste acima, chame updateProduct
    // e confira que result[0].values.price continua '10,00'
  })

  it('não altera a lista original', () => {
    // Monte a lista, chame updateProduct
    // e confira que products[1].values.price continua '20,00'
  })
})
