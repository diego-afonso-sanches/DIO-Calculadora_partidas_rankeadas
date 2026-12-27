# Calculadora de partidas ranqueadas

Projeto desenvolvido como parte do desafio de Lógica de Programação da
[Digital Innovation One (DIO)](https://www.dio.me/). O programa em JavaScript
calcula o saldo de vitórias de alguns jogadores e informa o nível de cada herói
com base na quantidade de vitórias.

## Funcionalidades

- Calcula o saldo de vitórias pela fórmula `vitórias - derrotas`.
- Define o nível com base no número de vitórias, não no saldo.
- Percorre uma lista de jogadores definida no arquivo `index.js`.
- Exibe o saldo e o nível de cada jogador no terminal.

## Regras de classificação

| Quantidade de vitórias | Nível |
| --- | --- |
| Menos de 10 | Ferro |
| 10 a 20 | Bronze |
| 21 a 50 | Prata |
| 51 a 80 | Ouro |
| 81 a 90 | Diamante |
| 91 a 100 | Lendário |
| Mais de 100 | Imortal |

Os limites acima correspondem às condições implementadas no projeto.

## Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.

Não há dependências externas ou passos adicionais de instalação.

## Como executar

Na raiz do projeto, execute:

```bash
node index.js
```

## Exemplo de saída

Com os jogadores predefinidos em `index.js`, a saída esperada é:

```text
O Herói tem de saldo de 10 está no nível de Bronze.
O Herói tem de saldo de 15 está no nível de Bronze.
O Herói tem de saldo de 40 está no nível de Prata.
O Herói tem de saldo de 60 está no nível de Ouro.
O Herói tem de saldo de 60 está no nível de Diamante.
```

## Estrutura do projeto

```text
.
├── index.js
└── README.md
```

## Visão geral do código

- `jogadores`: lista de objetos que contém as vitórias e derrotas de cada
  jogador.
- `calcularRanqueadas(vitorias, derrotas)`: calcula o saldo de vitórias.
- `definirNivel(vitorias)`: retorna o nível correspondente à quantidade de
  vitórias.
- Loop final: percorre os jogadores, calcula o saldo e exibe o resultado no
  terminal.

## Tecnologias utilizadas

- JavaScript
- Node.js
