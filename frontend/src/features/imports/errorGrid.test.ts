import { expect, it } from 'vitest'
import { errorGrid } from './errorGrid'

it('places each error on its row and column', () => {
  const grid = errorGrid([
    { row: 5, column: 'Monto', message: 'Inválido.' },
    { row: 2, column: 'RUC', message: 'Requerido.' },
    { row: 2, column: 'RUC', message: 'Debe tener 11 dígitos.' },
  ])

  expect(grid.map(({ row }) => row)).toEqual([2, 5])
  expect(grid[0].cells).toEqual(['', 'Requerido. Debe tener 11 dígitos.', '', '', '', ''])
  expect(grid[1].cells[3]).toBe('Inválido.')
})
