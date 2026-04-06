/*
3. Cálculo de IMC
Crie uma função chamada calcularIMC que receba dois parâmetros: peso e altura.
A função deve calcular o IMC utilizando a fórmula:

IMC = peso / (altura * altura)

A função deve retornar o valor do IMC.
Depois, utilize o retorno da função para exibir no console uma mensagem com o resultado.
*/

function calcularIMC (peso, altura){
    let IMC = peso / (altura*altura)
    return IMC
}

let resultadoIMC = calcularIMC(100.5, 1.73);
console.log(`O meu IMC é ${resultadoIMC}`);



