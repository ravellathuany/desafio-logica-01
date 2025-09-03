
const { calcularDesconto } = require('../src/calculoDesconto');
const { somarDoisNumeros } = require('../src/calculoDesconto');
const { expect } = require('chai');

//const resultadoDesconto = calcularDesconto(850, 15);
//console.log(resultadoDesconto);

describe('Testes da Função de Soma', function() {
    it('A função deve ser capaz de somar dois números positivos', function() {
        const resultadoDaSoma = somarDoisNumeros(5, 3);

        expect(resultadoDaSoma).to.equal(8);
    });

    it('A função deve ser capaz de somar um número positivo e um número negativo', function() {
        const resultadoDaSoma = somarDoisNumeros(50, -15);

        expect(resultadoDaSoma).to.equal(35);
    });

    it('A função deve ser capaz de somar dois números negativos', function() {
        const resultadoDaSoma = somarDoisNumeros(-15, -15);

        expect(resultadoDaSoma).to.equal(-30);
    });

});

describe('Testes da Função de Calcular Desconto', function() {
    it('A função deve ser capaz de calcular o valor final para um desconto igual a 0', function() {
        const resultadoFinalDesconto = calcularDesconto(850, 0);

        expect(resultadoFinalDesconto).to.equal(850);
    });

    it('A função deve ser capaz de calcular o valor final para um desconto maior que 0', function() {
        const resultadoFinalDesconto = calcularDesconto(850, 20);

        expect(resultadoFinalDesconto).to.equal(680);
    });

});