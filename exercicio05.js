/*
5. Número par ou ímpar
Crie uma função ehPar(numero) que retorna true se o número for par e false se for ímpar. Teste a função com diferentes valores. 
*/

function ehPar (numero){
    if (numero % 2 == 0){
        console.log(`O número ${numero} é par.`)
    } else if (numero % 2 == 1){
        console.log(`O número ${numero} é ímpar.`)
    }
}
ehPar(10)
