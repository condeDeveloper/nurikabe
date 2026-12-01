// Nurikabe.
//
// Pinte casas de preto (o mar) ate que:
//   1. cada ilha (pedaco branco ligado pelos lados) tenha exatamente um numero,
//      igual ao tamanho dela;
//   2. o mar seja um pedaco so, ligado pelos lados;
//   3. nao haja quadrado 2x2 todo preto.
//
// Aqui um tabuleiro de ate 30 casas cabe numa mascara de bits: bit i = casa i
// preta. Uma FORMA e uma mascara que cumpre 2 e 3; toda solucao de todo
// Nurikabe n x m e uma forma, e os numeros so escolhem uma casa de cada ilha.

export function geometria (n, m) {
  const total = n * m
  let cheio = 0
  let semEsquerda = 0 // casas que nao estao na coluna 0
  let semDireita = 0 // casas que nao estao na ultima coluna
  let canto2x2 = 0 // casas que podem ser o canto de cima-esquerda de um 2x2
  for (let i = 0; i < total; i++) {
    const r = Math.floor(i / m)
    const c = i % m
    cheio |= 1 << i
    if (c > 0) semEsquerda |= 1 << i
    if (c < m - 1) semDireita |= 1 << i
    if (r < n - 1 && c < m - 1) canto2x2 |= 1 << i
  }
  return { n, m, total, cheio: cheio >>> 0, semEsquerda: semEsquerda >>> 0, semDireita: semDireita >>> 0, canto2x2: canto2x2 >>> 0 }
}

// Cresce x dentro de dentro, pelos lados, ate parar.
export function cresce (g, x, dentro) {
  for (;;) {
    const y = (x | ((x << 1) & g.semEsquerda) | ((x >>> 1) & g.semDireita) | (x << g.m) | (x >>> g.m)) & dentro
    const z = y >>> 0
    if (z === x) return x
    x = z
  }
}

export function temQuadrado (g, mar) {
  return ((mar & (mar >>> 1) & (mar >>> g.m) & (mar >>> (g.m + 1)) & g.canto2x2) >>> 0) !== 0
}

export function marLigado (g, mar) {
  if (mar === 0) return true
  const primeira = (mar & -mar) >>> 0
  return cresce(g, primeira, mar) === mar
}

export function ehForma (g, mar) {
  return !temQuadrado(g, mar) && marLigado(g, mar)
}

// As ilhas de uma forma, como mascaras.
export function ilhas (g, mar) {
  let resto = (~mar & g.cheio) >>> 0
  const r = []
  while (resto) {
    const ilha = cresce(g, (resto & -resto) >>> 0, resto)
    r.push(ilha)
    resto = (resto & ~ilha) >>> 0
  }
  return r
}

export function popcount (x) {
  let c = 0
  while (x) { x &= x - 1; c++ }
  return c
}

// Todas as formas n x m. f(mar) para cada uma.
export function formas (n, m, f) {
  const g = geometria(n, m)
  let conta = 0
  for (let mar = 0; mar < 2 ** g.total; mar++) {
    if (temQuadrado(g, mar)) continue
    if (!marLigado(g, mar)) continue
    conta++
    if (f) f(mar, g)
  }
  return conta
}

// Os quebra-cabecas: cada forma, com um numero em uma casa de cada ilha, e um
// quebra-cabeca que tem essa forma como solucao. A chave de um quebra-cabeca e
// a lista ordenada de (casa, numero). Conta quantas formas cada chave aceita.
export function quebraCabecas (n, m) {
  const porChave = new Map()
  let formasTotal = 0
  formas(n, m, (mar, g) => {
    formasTotal++
    const is = ilhas(g, mar)
    const casasDe = is.map((x) => { const v = []; for (let i = 0; i < g.total; i++) if ((x >>> i) & 1) v.push(i); return v })
    const tam = is.map(popcount)
    // percorre o produto das escolhas
    const escolha = new Array(is.length).fill(0)
    for (;;) {
      const pares = []
      for (let k = 0; k < is.length; k++) pares.push(casasDe[k][escolha[k]] * 64 + tam[k])
      pares.sort((a, b) => a - b)
      const chave = pares.join(',')
      porChave.set(chave, (porChave.get(chave) || 0) + 1)
      let k = 0
      while (k < is.length && ++escolha[k] === casasDe[k].length) { escolha[k] = 0; k++ }
      if (k === is.length) break
    }
  })
  return { formas: formasTotal, porChave }
}

// Le uma chave de volta: [[casa, numero], ...].
export function leChave (chave) {
  if (chave === '') return []
  return chave.split(',').map(Number).map((x) => [Math.floor(x / 64), x % 64])
}

// Todas as solucoes de um quebra-cabeca dado por numeros [[casa, numero], ...],
// pela lista de formas: uma forma serve se cada ilha tem exatamente um numero,
// igual ao tamanho, e nenhuma casa numerada esta no mar.
export function confereForma (g, mar, numeros) {
  for (const [c] of numeros) if ((mar >>> c) & 1) return false
  const is = ilhas(g, mar)
  if (is.length !== numeros.length) return false
  for (const ilha of is) {
    let achou = 0
    let valor = 0
    for (const [c, v] of numeros) if ((ilha >>> c) & 1) { achou++; valor = v }
    if (achou !== 1 || valor !== popcount(ilha)) return false
  }
  return true
}

export function sorteador (semente) {
  let a = semente >>> 0
  return () => {
    a = (a + 0x6D2B79F5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
