import { describe, expect, it } from 'vitest'
import { isValidEan } from './ean'

describe('isValidEan', () => {
  it.each([
    ['4006381333931', 'EAN-13'],
    ['96385074', 'EAN-8'],
    ['036000291452', 'UPC-A'],
    ['10012345678902', 'GTIN-14'],
  ])('aceita %s (%s)', (code) => {
    expect(isValidEan(code)).toBe(true)
  })

  it('recusa dígito verificador errado', () => {
    expect(isValidEan('4006381333932')).toBe(false)
  })

  it('recusa tamanho inválido', () => {
    expect(isValidEan('400638133393')).toBe(false)
    expect(isValidEan('123')).toBe(false)
  })

  it('recusa letras, espaços e notação científica do Excel', () => {
    expect(isValidEan('40063813339A1')).toBe(false)
    expect(isValidEan('4006381 333931')).toBe(false)
    expect(isValidEan('4,00638E+12')).toBe(false)
  })
})
