// Desafio: Calculadora de partidas ranqueadas

let jogadores = [
    {vitorias: 10, derrotas: 0},
    {vitorias: 20, derrotas: 5},
    {vitorias: 50, derrotas: 10},
    {vitorias: 80, derrotas: 20},
    {vitorias: 90, derrotas: 30},
];

function calcularRanqueadas(vitorias, derrotas) {
    return vitorias - derrotas;
}

function definirNivel(vitorias){
    if (vitorias < 10) {
        return "Ferro";
    } else if (vitorias <= 20) {
        return "Bronze";
    } else if (vitorias <= 50) {
        return "Prata";
    } else if (vitorias <= 80) {
        return "Ouro";
    } else if (vitorias <= 90) {
        return "Diamante";
    } else if (vitorias <= 100) {
        return "Lendário";
    } else {
        return "Imortal";
    }
}

for (const jogador of jogadores) {
    const nivel = definirNivel(jogador.vitorias);
    const saldoVitorias = calcularRanqueadas(jogador.vitorias, jogador.derrotas);
    
    console.log("O Herói tem de saldo de " + saldoVitorias + " está no nível de " + nivel + ".");
}