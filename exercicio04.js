/* 
4. Verificar aprovação
Crie uma função verificarAprovacao(nota) que retorna "Aprovado" se nota >= 7 ou "Reprovado" caso contrário.
*/

function verificarAprovacao(nota){
    if (nota >= 7) {
        console.log("Aluno aprovado!")
    } else if (nota < 7) {
        console.log("Aluno reprovado. Tente novamente no próximo ano.")
    }
}
verificarAprovacao(9);