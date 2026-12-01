// As regras: formas a mao, ilhas e a conferencia de um quebra-cabeca.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { geometria, ehForma, ilhas, popcount, confereForma, formas, quebraCabecas, leChave } from '../js/nurikabe.js'

const mascara = (s) => {
  // s: linhas de '#' (mar) e '.' (ilha)
  const v = s.join('')
  let x = 0
  for (let i = 0; i < v.length; i++) if (v[i] === '#') x |= 1 << i
  return x >>> 0
}

test('o 2x2 todo preto nao e forma; tres pretas sao', () => {
  const g = geometria(2, 2)
  assert.equal(ehForma(g, mascara(['##', '##'])), false)
  assert.equal(ehForma(g, mascara(['##', '#.'])), true)
})

test('mar partido nao e forma', () => {
  const g = geometria(3, 3)
  assert.equal(ehForma(g, mascara(['#..', '...', '..#'])), false)
  assert.equal(ehForma(g, mascara(['#..', '#..', '###'])), true)
})

test('as ilhas de uma forma', () => {
  const g = geometria(3, 3)
  const is = ilhas(g, mascara(['.#.', '###', '.#.']))
  assert.equal(is.length, 4)
  assert.deepEqual(is.map(popcount), [1, 1, 1, 1])
  const um = ilhas(g, mascara(['#..', '#..', '###']))
  assert.deepEqual(um.map(popcount), [4])
})

test('conferir um quebra-cabeca contra uma forma', () => {
  const g = geometria(3, 3)
  const mar = mascara(['#..', '#..', '###'])
  assert.equal(confereForma(g, mar, [[1, 4]]), true)
  assert.equal(confereForma(g, mar, [[1, 3]]), false) // tamanho errado
  assert.equal(confereForma(g, mar, [[0, 4]]), false) // numero no mar
  assert.equal(confereForma(g, mar, [[1, 2], [5, 2]]), false) // dois numeros numa ilha
})

test('2x2: as 13 formas contadas a mao', () => {
  // tudo branco (1), uma preta (4), duas pretas vizinhas (4), duas na
  // diagonal nao (mar partido), tres pretas (4): 1 + 4 + 4 + 4 = 13
  assert.equal(formas(2, 2), 13)
})

test('a chave de um quebra-cabeca vai e volta', () => {
  const q = quebraCabecas(2, 2)
  for (const k of q.porChave.keys()) {
    const v = leChave(k)
    assert.equal(v.map(([c, x]) => c * 64 + x).join(','), k)
  }
  // no 2x2 todo numero tem de dar ilha: 16 quebra-cabecas
  assert.equal(q.porChave.size, 16)
})
