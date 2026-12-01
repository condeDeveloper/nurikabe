// O juiz. Nao importa nada de nurikabe.js.
//
// Trabalha com vetores de casas e busca em largura de verdade, casa por casa,
// sem mascara de bits. Duas coisas:
//   - conta as formas testando todas as pintadas pelas regras 2 e 3;
//   - resolve um quebra-cabeca testando TODAS as pintadas pelas tres regras.

function vizinhas (i, n, m) {
  const r = Math.floor(i / m)
  const c = i % m
  const v = []
  if (r > 0) v.push(i - m)
  if (r < n - 1) v.push(i + m)
  if (c > 0) v.push(i - 1)
  if (c < m - 1) v.push(i + 1)
  return v
}

// Os pedacos de casas com preto[i] === cor, cada um como lista de casas.
function pedacos (preto, n, m, cor) {
  const visto = new Uint8Array(n * m)
  const r = []
  for (let i = 0; i < n * m; i++) {
    if (preto[i] !== cor || visto[i]) continue
    const fila = [i]
    visto[i] = 1
    for (let k = 0; k < fila.length; k++) {
      for (const j of vizinhas(fila[k], n, m)) {
        if (preto[j] === cor && !visto[j]) { visto[j] = 1; fila.push(j) }
      }
    }
    r.push(fila)
  }
  return r
}

function regrasDoMar (preto, n, m) {
  for (let r = 0; r + 1 < n; r++) {
    for (let c = 0; c + 1 < m; c++) {
      const i = r * m + c
      if (preto[i] && preto[i + 1] && preto[i + m] && preto[i + m + 1]) return false
    }
  }
  return pedacos(preto, n, m, 1).length <= 1
}

export function contaFormas (n, m) {
  const preto = new Uint8Array(n * m)
  let conta = 0
  for (let s = 0; s < 2 ** (n * m); s++) {
    for (let i = 0; i < n * m; i++) preto[i] = (s >> i) & 1
    if (regrasDoMar(preto, n, m)) conta++
  }
  return conta
}

// numeros: [[casa, valor], ...]. Devolve quantas pintadas cumprem as tres regras.
export function resolveBruto (numeros, n, m) {
  const preto = new Uint8Array(n * m)
  const valor = new Int32Array(n * m)
  for (const [c, v] of numeros) valor[c] = v
  let conta = 0
  for (let s = 0; s < 2 ** (n * m); s++) {
    let ok = true
    for (let i = 0; i < n * m; i++) {
      preto[i] = (s >> i) & 1
      if (preto[i] && valor[i]) ok = false
    }
    if (!ok || !regrasDoMar(preto, n, m)) continue
    for (const ilha of pedacos(preto, n, m, 0)) {
      const nums = ilha.filter((i) => valor[i])
      if (nums.length !== 1 || valor[nums[0]] !== ilha.length) { ok = false; break }
    }
    if (ok) conta++
  }
  return conta
}
