// O 5x5 inteiro: meio minuto e meio giga, rodado uma vez no job das tabelas.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resumo, umNumero } from '../js/medidas.js'
import { quebraCabecas, leChave } from '../js/nurikabe.js'

test('5x5: formas, quebra-cabecas, unicos e o pior', () => {
  const r = resumo(5, 5)
  assert.deepEqual([r.formas, r.quebraCabecas, r.unicos, r.pior], [318890, 2184488, 972276, 689])
  assert.deepEqual(r.piorNumeros, [[20, 18]])
  assert.deepEqual(r.porNumeros.map((x) => [x.numeros, x.total, x.unicos]), [
    [1, 455, 25], [2, 34186, 2468], [3, 377492, 71902], [4, 918295, 338709], [5, 669458, 408022],
    [6, 168488, 136070], [7, 15654, 14628], [8, 459, 451], [9, 1, 1]
  ])
})

test('5x5: um numero so com solucao unica, so o tabuleiro inteiro', () => {
  const u = umNumero(5, 5)
  assert.equal(u.length, 25)
  assert.ok(u.every(([, v]) => v === 25))
})

test('5x5: o de nove numeros sao nove ilhas de 1 nas casas de linha e coluna pares', () => {
  const q = quebraCabecas(5, 5)
  const nove = [...q.porChave.keys()].filter((k) => k.split(',').length === 9).map(leChave)
  assert.deepEqual(nove, [[[0, 1], [2, 1], [4, 1], [10, 1], [12, 1], [14, 1], [20, 1], [22, 1], [24, 1]]])
})
