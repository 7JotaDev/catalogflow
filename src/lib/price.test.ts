import { describe, expect, it } from 'vitest'
import { parsePriceToCents } from './price'

describe('parsePriceToCents', () => {
  it.each([
    ['49,90', 4990],
    ['R$ 49,90', 4990],
    ['1.234,56', 123456],
    ['1234.56', 123456],
    ['1,234.56', 123456],
    ['49.9', 4990],
    ['1.234', 123400],
    ['19.99', 1999],
    ['10', 1000],
    ['-10,00', -1000],
  ])('converte "%s" em %i centavos', (input, expected) => {
    expect(parsePriceToCents(input)).toBe(expected)
  })

  it.each(['', 'abc', '12a', '1.23.4', 'R$'])('devolve null para "%s"', (input) => {
    expect(parsePriceToCents(input)).toBeNull()
  })
})
