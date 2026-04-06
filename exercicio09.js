/* 
9. Callback simples
Crie uma função executarAcao(acao) que recebe uma função como parâmetro e a executa. Teste passando uma função que imprime "Executando ação!".
*/

function executarAcao(acao) { 
    acao(); 
} 

executarAcao(function() { 
    console.log("Executando ação!"); 
}); 