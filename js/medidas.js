// As tabelas do README. Cada funcao aqui e chamada pelo medidor e pelos testes
// de medidas: o numero que aparece no README e o numero que o teste prende.

import { formas, quebraCabecas, leChave } from './nurikabe.js'
import { contaFormas, resolveBruto } from './juiz.js'

const cache = new Map()

// Para o tamanho n x m: as formas, os quebra-cabecas, os de solucao unica,
// tudo separado pelo numero de numeros (que e o numero de ilhas).
export function resumo (n, m) {
  const chave = n + 'x' + m
  if (cache.has(chave)) return cache.get(chave)
  const q = quebraCabecas(n, m)
  const porNumeros = []
  let unicos = 0
  let pior = 0
  let piorChave = ''
  for (const [k, v] of q.porChave) {
    const c = k === '' ? 0 : k.split(',').length
    while (porNumeros.length <= c) porNumeros.push({ numeros: porNumeros.length, total: 0, unicos: 0 })
    porNumeros[c].total++
    if (v === 1) { unicos++; porNumeros[c].unicos++ }
    if (v > pior || (v === pior && k < piorChave)) { pior = v; piorChave = k }
  }
  const r = {
    n, m, formas: q.formas, quebraCabecas: q.porChave.size, unicos,
    porNumeros: porNumeros.filter((x) => x.total > 0),
    pior, piorNumeros: leChave(piorChave)
  }
  cache.set(chave, r)
  return r
}

// Os quebra-cabecas de solucao unica com um numero so.
export function umNumero (n, m) {
  const q = quebraCabecas(n, m)
  const r = []
  for (const [k, v] of q.porChave) {
    if (v !== 1 || k === '' || k.includes(',')) continue
    r.push(leChave(k)[0])
  }
  return r.sort((a, b) => a[0] - b[0] || a[1] - b[1])
}

// As formas pela mascara de bits contra o juiz por busca em largura.
export function formasContraJuiz (tamanhos) {
  return tamanhos.map(([n, m]) => ({ n, m, bits: formas(n, m), juiz: contaFormas(n, m) }))
}

// Todo quebra-cabeca de n x m: o numero de formas que a lista diz que ele
// aceita contra o numero de pintadas que o juiz acha testando todas.
export function quebraCabecasContraJuiz (n, m) {
  const q = quebraCabecas(n, m)
  let difs = 0
  for (const [k, v] of q.porChave) {
    if (resolveBruto(leChave(k), n, m) !== v) difs++
  }
  return { quebraCabecas: q.porChave.size, difs }
}
