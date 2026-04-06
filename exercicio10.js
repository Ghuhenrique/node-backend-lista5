/* 10. Desafio do quiz
Crie uma função fazerPergunta(pergunta, respostaCorreta). A função deve exibir a pergunta e depois mostrar se a resposta está certa ou errada (simule a resposta com uma variável). */

function fazerPergunta(pergunta, respostaCorreta) { 
    let respostaUsuario = respostaCorreta; // simulação da resposta 
    if (respostaUsuario === respostaCorreta) { 
        console.log("Resposta correta!"); 
    } else { 
        console.log("Resposta errada!"); 
    } 
} 

fazerPergunta("Qual é a capital do Brasil?", "Brasília"); 