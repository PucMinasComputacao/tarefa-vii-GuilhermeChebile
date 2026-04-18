function calcular() {
let nome = prompt("Digite seu nome:");

let renda = Number(prompt("Digite sua renda mensal:"))
while (isNaN(renda) || renda <= 0) {
    renda = Number(prompt("Valor inválido! Digite sua renda mensal:"));
}
let qtdDespesas = Number(prompt("Digite a quantidade de despesas (1 a 5):"));
while (isNaN(qtdDespesas)) {
    qtdDespesas = Number(prompt("Valor inválido! Digite a quantidade de despesas (1 a 5):"));
}
if (qtdDespesas < 1) qtdDespesas = 1;
if (qtdDespesas > 5) qtdDespesas = 5;

let totalDespesas = 0;
for (let i = 1; i <= qtdDespesas; i++) {
    let valor = Number(prompt("Digite o valor da despesa " + i + ":"));
    while (isNaN(valor) || valor < 0) {
        valor = Number(prompt("Valor inválido! Digite o valor da despesa " + i + ":"));
    }
    totalDespesas += valor;
}

let sobra = renda - totalDespesas;
let mensagem;
if (totalDespesas > renda) {
    mensagem = "Atenção: você gastou mais do que ganhou.";
} else {
    if (sobra >= renda * 0.3) {
        mensagem = "Ótimo: boa margem de sobra.";
    } else {
        mensagem = "Ok: dá para melhorar a sobra.";
    }
}

let resultado = 
    "Nome: " + nome +
    "\nRenda: R$ " + renda.toFixed(2) +
    "\nTotal de despesas: R$ " + totalDespesas.toFixed(2) +
    "\nSobra: R$ " + sobra.toFixed(2) +
    "\n" + mensagem;

alert(resultado); 
console.log(resultado);
}