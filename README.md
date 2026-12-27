# Desafio Lógica de Programação DIO: Calculadora de partidas ranqueadas

Projeto desenvolvido como parte do desafio de Lógica de Programação da DIO. O programa utiliza JavaScript para calcular o saldo de vitórias de jogadores e determinar seu nível com base no número de vitórias.

## Funcionalidades

- Calcula o saldo de vitórias pela fórmula `vitórias - derrotas`.
- Determina o nível do jogador com base no número de vitórias.
- Percorre uma lista de jogadores predefinida e apresenta os resultados no terminal.

## Regras de classificação

| Vitórias | Nível |
| --- | --- |
| Menos de 10 | Ferro |
| 10 a 20 | Bronze |
| 21 a 50 | Prata |
| 51 a 80 | Ouro |
| 81 a 90 | Diamante |
| 91 a 100 | Lendário |
| Mais de 100 | Imortal |

## Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.

## Como executar

Na pasta do projeto, execute:

```bash
node index.js
```

## Exemplo de saída
Com os dados predefinidos em index.js, o programa gera mensagens semelhantes a:
O Herói tem de saldo de 10 está no nível de Bronze.
O Herói tem de saldo de 15 está no nível de Bronze.
O Herói tem de saldo de 40 está no nível de Prata.
O Herói tem de saldo de 60 está no nível de Ouro.
O Herói tem de saldo de 60 está no nível de Diamante.

## Estrutura do código
jogadores: lista de objetos contendo vitórias e derrotas.
calcularRankeadas(vitorias, derrotas): calcula o saldo de vitórias.
definirNivel(vitorias): retorna o nível correspondente à quantidade de vitórias.
Loop final: calcula e exibe os dados de cada jogador.

## Estrutura esperada do projeto
.
├── index.js
└── README.md

## Tecnologias
JavaScript
Node.js
