// A pagina: so desenho e clique. Os quebra-cabecas vem da varredura inteira
// de nurikabe.js, o mesmo arquivo que os testes varrem: a pagina sorteia um
// dos de solucao unica.

import { quebraCabecas, leChave, geometria, ehForma, confereForma, sorteador } from './nurikabe.js'

const elTab = document.getElementById('tabuleiro')
const elEstado = document.getElementById('estado')
const elTam = document.getElementById('tamanho')
const elDif = document.getElementById('dificuldade')

const listas = new Map()
function unicosDe (n, m) {
  const k = n + 'x' + m
  if (!listas.has(k)) {
    const q = quebraCabecas(n, m)
    const v = []
    for (const [ch, quantas] of q.porChave) {
      if (quantas !== 1 || ch === '') continue
      const nums = leChave(ch)
      // o numero igual ao tabuleiro inteiro nao tem graca: nao ha mar
      if (nums.length === 1 && nums[0][1] === n * m) continue
      v.push(nums)
    }
    listas.set(k, v)
  }
  return listas.get(k)
}

let n, m, numeros, marca, solucaoMar
const rnd = sorteador(Math.floor(Math.random() * 2 ** 31))

function novo () {
  ;[n, m] = elTam.value.split('x').map(Number)
  const todos = unicosDe(n, m)
  const poucos = elDif.value === 'dificil'
  const menor = Math.min(...todos.map((x) => x.length))
  const candidatos = todos.filter((x) => (poucos ? x.length <= menor + 1 : x.length >= menor + 2))
  numeros = candidatos[Math.floor(rnd() * candidatos.length)]
  marca = new Uint8Array(n * m) // 0 nada, 1 mar, 2 ponto
  // a solucao: a unica forma que aceita estes numeros
  const g = geometria(n, m)
  solucaoMar = null
  for (let mar = 0; mar < 2 ** (n * m) && solucaoMar === null; mar++) {
    if (ehForma(g, mar) && confereForma(g, mar, numeros)) solucaoMar = mar
  }
  elEstado.textContent = `${numeros.length} números; ${candidatos.length.toLocaleString('pt-BR')} quebra-cabeças de solução única com essa quantidade.`
  desenha()
}

function marAtual () {
  let x = 0
  for (let i = 0; i < n * m; i++) if (marca[i] === 1) x |= 1 << i
  return x >>> 0
}

function desenha () {
  elTab.style.gridTemplateColumns = `repeat(${m}, 1fr)`
  elTab.style.width = `min(100%, ${m * 60}px)`
  elTab.innerHTML = ''
  const valor = new Map(numeros)
  for (let i = 0; i < n * m; i++) {
    const b = document.createElement('button')
    b.type = 'button'
    if (valor.has(i)) {
      b.className = 'casa numero'
      b.disabled = true
      b.textContent = valor.get(i)
    } else {
      b.className = 'casa' + (marca[i] === 1 ? ' mar' : marca[i] === 2 ? ' ponto' : '')
      b.addEventListener('click', () => { marca[i] = (marca[i] + 1) % 3; desenha() })
    }
    elTab.appendChild(b)
  }
  const g = geometria(n, m)
  const mar = marAtual()
  if (ehForma(g, mar) && confereForma(g, mar, numeros)) elEstado.innerHTML = '<span class="ok">Resolvido.</span>'
}

document.getElementById('novo').addEventListener('click', novo)
document.getElementById('conferir').addEventListener('click', () => {
  const g = geometria(n, m)
  const mar = marAtual()
  elEstado.innerHTML = ehForma(g, mar) && confereForma(g, mar, numeros) ? '<span class="ok">Resolvido.</span>' : '<span class="aviso">Ainda não.</span>'
})
document.getElementById('mostrar').addEventListener('click', () => {
  for (let i = 0; i < n * m; i++) marca[i] = (solucaoMar >>> i) & 1
  desenha()
})
elTam.addEventListener('change', novo)
elDif.addEventListener('change', novo)
novo()
