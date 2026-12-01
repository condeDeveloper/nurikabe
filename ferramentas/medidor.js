#!/usr/bin/env node
// O medidor. Roda as tabelas e cospe os numeros que vao para o README.
//
//   node ferramentas/medidor.js            as tabelas rapidas (ate 4x5)
//   node ferramentas/medidor.js resumo     formas, quebra-cabecas e unicos ate 4x5
//   node ferramentas/medidor.js numeros    unicos por numero de numeros
//   node ferramentas/medidor.js um         os de um numero so com solucao unica
//   node ferramentas/medidor.js juiz       as mascaras contra a busca em largura
//   node ferramentas/medidor.js cinco      o 5x5 inteiro (meio minuto, meio giga)

import { resumo, umNumero, formasContraJuiz, quebraCabecasContraJuiz } from '../js/medidas.js'

const n = (x) => Number(x).toLocaleString('pt-BR')
const pc = (a, b) => (100 * a / b).toFixed(2).replace('.', ',') + '%'
const TAM = [[2, 2], [2, 3], [3, 3], [3, 4], [4, 4], [4, 5], [5, 4]]

function linha (a, b) {
  const t = Date.now()
  const r = resumo(a, b)
  console.log(`  ${a}x${b}: ${n(r.formas)} formas, ${n(r.quebraCabecas)} quebra-cabecas, ${n(r.unicos)} de solucao unica (${pc(r.unicos, r.quebraCabecas)}); o pior aceita ${r.pior} formas: ${JSON.stringify(r.piorNumeros)}  [${n(Date.now() - t)} ms]`)
}

function tResumo (tam = TAM) {
  console.log('\n== formas e quebra-cabecas ==')
  for (const [a, b] of tam) linha(a, b)
}

function tNumeros (tam = [[3, 3], [3, 4], [4, 4], [4, 5]]) {
  console.log('\n== unicos por numero de numeros (= de ilhas) ==')
  for (const [a, b] of tam) {
    console.log(`  ${a}x${b}: ` + resumo(a, b).porNumeros.map((x) => `${x.numeros}: ${n(x.unicos)}/${n(x.total)}`).join(', '))
  }
}

function tUm (tam = [[3, 3], [3, 4], [4, 4], [4, 5]]) {
  console.log('\n== um numero so, solucao unica ==')
  for (const [a, b] of tam) {
    const u = umNumero(a, b)
    const fora = u.filter(([, v]) => v !== a * b)
    console.log(`  ${a}x${b}: ${u.length}; fora o numero ${a * b} (o tabuleiro inteiro branco): ${fora.length ? JSON.stringify(fora) : 'nenhum'}`)
  }
}

function tJuiz () {
  console.log('\n== as mascaras de bits contra o juiz ==')
  for (const l of formasContraJuiz([[2, 2], [2, 3], [3, 3], [3, 4], [4, 4]])) console.log(`  formas ${l.n}x${l.m}: ${n(l.bits)} / ${n(l.juiz)}`)
  for (const [a, b] of [[3, 3], [3, 4]]) {
    const r = quebraCabecasContraJuiz(a, b)
    console.log(`  quebra-cabecas ${a}x${b}: ${n(r.quebraCabecas)}, ${r.difs} divergencias`)
  }
}

function tCinco () {
  tResumo([[5, 5]])
  tNumeros([[5, 5]])
  tUm([[5, 5]])
}

const tabelas = { resumo: () => tResumo(), numeros: () => tNumeros(), um: () => tUm(), juiz: tJuiz, cinco: tCinco }
const pedido = process.argv[2]
if (pedido) {
  if (!tabelas[pedido]) { console.error('tabela desconhecida: ' + pedido); process.exit(1) }
  tabelas[pedido]()
} else {
  for (const k of ['resumo', 'numeros', 'um', 'juiz']) tabelas[k]()
}
