// As mascaras de bits contra o juiz por busca em largura, que nao importa nada delas.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formasContraJuiz, quebraCabecasContraJuiz } from '../js/medidas.js'

test('as formas ate 4x4 batem com o juiz que testa toda pintada', () => {
  for (const l of formasContraJuiz([[2, 2], [2, 3], [3, 3], [3, 4], [4, 4]])) assert.equal(l.bits, l.juiz, `${l.n}x${l.m}`)
})

test('todo quebra-cabeca 3x3 e 3x4: as solucoes pela lista de formas batem com todas as pintadas', () => {
  assert.deepEqual(quebraCabecasContraJuiz(3, 3), { quebraCabecas: 244, difs: 0 })
  assert.deepEqual(quebraCabecasContraJuiz(3, 4), { quebraCabecas: 1391, difs: 0 })
})
