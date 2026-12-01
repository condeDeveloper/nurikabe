# Nurikabe

Nurikabe jogável e **todos** os quebra-cabeças até 5×5 varridos, em JavaScript puro, sem dependência nenhuma.

Pinte casas de preto (o mar) até que:

1. cada ilha (pedaço branco ligado pelos lados) tenha exatamente um número, igual ao tamanho dela;
2. o mar seja um pedaço só, ligado pelos lados;
3. não haja quadrado 2×2 todo preto.

**Página jogável:** <https://condedeveloper.github.io/nurikabe/>

---

## Os quatro achados

**1. Todos os quebra-cabeças 5×5: 2.184.488, e 44,51% têm solução única.** As regras 2 e 3 não olham os números, então toda solução de todo Nurikabe 5×5 é uma das **318.890 formas** (mar ligado, sem 2×2). E todo quebra-cabeça com solução sai de uma forma com um número numa casa de cada ilha. Percorrendo as formas e todas as escolhas de casa, saem **2.184.488** quebra-cabeças distintos, dos quais **972.276** aceitam uma forma só.

**2. Quanto mais números, mais único, mas o caminho é longo.** No 5×5, com 1 número só **25 de 455** são únicos (5,49%); com 2, 2.468 de 34.186; com 4, 36,88%; com 6, 80,76%; com 8, **451 de 459**. O máximo de números é 9, e o quebra-cabeça de 9 é um só: nove ilhas de 1 nas casas de linha e coluna pares, com o mar em grade entre elas. Único, claro.

**3. Um número sozinho quase nunca basta, e no 5×5 nunca.** Um número igual ao tabuleiro inteiro tem solução única, mas trivial: não há mar. Fora esse, o 3×3 tem **5** quebra-cabeças de um número só com solução única (um 1 no centro, com o mar em anel, e um 2 em cada meio de borda), o 3×4 tem **8**, o 4×4 tem **4** (um 4 em qualquer das quatro casas do meio) e o 4×5 tem **4**. O 5×5 tem **nenhum**: os 25 únicos de um número são os 25 jeitos de pôr o 25.

**4. O pior quebra-cabeça é sempre um número só, na borda.** O que mais aceita formas em cada tamanho: um 12 no canto do 4×4 (64 soluções), um 14 na borda esquerda do 4×5, logo abaixo do canto (161), e um **18 no canto de baixo à esquerda do 5×5, com 689 soluções**.

---

## As tabelas

Todos os números abaixo saem de `node ferramentas/medidor.js` e estão presos em `testes/`. Nenhum foi digitado à mão.

### Formas e quebra-cabeças

| tabuleiro | formas | quebra-cabeças | solução única | o pior aceita |
| --- | --- | --- | --- | --- |
| 2×2 | 13 | 16 | 8 | 3 |
| 2×3 | 34 | 48 | 28 | 5 |
| 3×3 | 140 | 244 | 139 | 11 |
| 3×4 | 545 | 1.391 | 758 | 23 |
| 4×4 | 3.756 | 13.364 | 6.378 (47,73%) | 64 |
| 4×5 | 25.823 | 126.875 | 59.382 (46,80%) | 161 |
| 5×5 | 318.890 | 2.184.488 | 972.276 (44,51%) | 689 |

O 4×5 e o 5×4 dão os mesmos quatro números.

### Únicos por quantidade de números, 5×5

| números | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| quebra-cabeças | 455 | 34.186 | 377.492 | 918.295 | 669.458 | 168.488 | 15.654 | 459 | 1 |
| solução única | 25 | 2.468 | 71.902 | 338.709 | 408.022 | 136.070 | 14.628 | 451 | 1 |

### A busca contra o juiz

| conferência | resultado |
| --- | --- |
| formas por máscara de bits contra busca em largura em toda pintada, 2×2 a 4×4 | iguais (13, 34, 140, 545, 3.756) |
| cada um dos 244 quebra-cabeças 3×3: formas aceitas contra todas as 512 pintadas | 0 divergências |
| cada um dos 1.391 quebra-cabeças 3×4, contra todas as 4.096 pintadas | 0 divergências |

---

## Como funciona

**As formas** (`js/nurikabe.js`) cabem numa máscara de bits de até 30 casas. O 2×2 preto é um E de quatro deslocamentos da máscara; o mar ligado é crescer a primeira casa preta para os lados, dentro do mar, até parar, e ver se cobriu tudo. As ilhas saem do mesmo crescimento aplicado às brancas. As 2²⁵ máscaras do 5×5 passam em menos de um segundo.

**Os quebra-cabeças** saem de cada forma com todas as escolhas de uma casa por ilha, cada uma com o tamanho da ilha. A chave de um quebra-cabeça é a lista ordenada de `(casa, número)`, e um `Map` conta quantas formas cada chave aceita: aceitar uma só é ter solução única.

**O juiz** (`js/juiz.js`) não importa nada disso: trabalha com vetores de casas e busca em largura casa por casa, conta as formas testando toda pintada, e resolve cada quebra-cabeça 3×3 e 3×4 testando **todas** as pintadas pelas três regras.

**A página** monta ao abrir a lista inteira dos quebra-cabeças de solução única do 4×4 e do 4×5 e sorteia um.

---

## O que as medidas me corrigiram

Nada quebrou: as formas, os quebra-cabeças e o juiz bateram na primeira rodada.

---

## Como rodar

Precisa de Node 20 ou mais novo. Sem dependência nenhuma.

```bash
npm test                            # a suíte inteira (16 testes, o 5x5 leva meio minuto)
npm run medir                       # as tabelas rápidas
node ferramentas/medidor.js cinco   # o 5x5 inteiro
```

## Licença

MIT
