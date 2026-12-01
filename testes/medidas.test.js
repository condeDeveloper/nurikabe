// Os numeros do README presos. Se o codigo mudar e um numero mudar, quebra.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resumo, umNumero } from '../js/medidas.js'

const linha = (n, m) => {
  const r = resumo(n, m)
  return [r.formas, r.quebraCabecas, r.unicos, r.pior]
}

test('formas, quebra-cabecas, unicos e o pior, ate 4x5', () => {
  assert.deepEqual(linha(2, 2), [13, 16, 8, 3])
  assert.deepEqual(linha(2, 3), [34, 48, 28, 5])
  assert.deepEqual(linha(3, 3), [140, 244, 139, 11])
  assert.deepEqual(linha(3, 4), [545, 1391, 758, 23])
  assert.deepEqual(linha(4, 4), [3756, 13364, 6378, 64])
  assert.deepEqual(linha(4, 5), [25823, 126875, 59382, 161])
})

test('4x5 e 5x4 dao os mesmos numeros', () => {
  assert.deepEqual(linha(4, 5), linha(5, 4))
})

test('o pior quebra-cabeca de cada tamanho e um numero so', () => {
  assert.deepEqual(resumo(4, 4).piorNumeros, [[0, 12]])
  assert.deepEqual(resumo(4, 5).piorNumeros, [[5, 14]])
  assert.deepEqual(resumo(3, 3).piorNumeros, [[2, 6]])
})

test('quanto mais numeros, mais unico: 4x4 e 4x5 por numero de numeros', () => {
  assert.deepEqual(resumo(4, 4).porNumeros.map((x) => [x.numeros, x.total, x.unicos]),
    [[1, 192, 20], [2, 3812, 864], [3, 6960, 3572], [4, 2276, 1798], [5, 124, 124]])
  assert.deepEqual(resumo(4, 5).porNumeros.map((x) => [x.numeros, x.total, x.unicos]),
    [[1, 302, 24], [2, 11736, 1572], [3, 53354, 17916], [4, 48205, 28594], [5, 12516, 10526], [6, 760, 748], [7, 2, 2]])
})

test('um numero so e solucao unica: o tabuleiro inteiro, e mais quatro', () => {
  const q = umNumero(4, 4)
  assert.equal(q.length, 20)
  assert.deepEqual(q.filter(([, v]) => v !== 16), [[5, 4], [6, 4], [9, 4], [10, 4]])
  const r = umNumero(4, 5)
  assert.equal(r.length, 24)
  assert.deepEqual(r.filter(([, v]) => v !== 20), [[2, 6], [7, 5], [12, 5], [17, 6]])
})
