
function somarDoisNumeros(valor1, valor2) {
    return valor1 + valor2;
}

function calcularDesconto(valor, desconto) {

    const porcentagemAtual = 100 - desconto;

    const valorFinal = valor * (porcentagemAtual/100);

    return valorFinal;
}

module.exports = {
    calcularDesconto,
    somarDoisNumeros
}