// Exemplo 02 - Ilustração do "Callback Hell"
// Funções que simulam operações assíncronas (ex: chamada de API,
// acesso a banco de dados)
function primeiraFuncao(callback) {
    console.log("Iniciando primeira função...");
    setTimeout(function() {
        const resultado1 = "Resultado 1";
        console.log("Primeira função concluída.");
        callback(resultado1);
    }, 1000); // Leva 1 segundo
}

function segundaFuncao(dado, callback) {
    console.log("Iniciando segunda função com:", dado);
    setTimeout(function() {
        const resultado2 = dado + ", Resultado 2";
        console.log("Segunda função concluída.");
        callback(resultado2);
    }, 1000); // Leva 1 segundo
}

function terceiraFuncao(dado, callback) {
    console.log("Iniciando terceira função com:", dado);
    setTimeout(function() {
        const resultado3 = dado + ", Resultado 3";
        console.log("Terceira função concluída.");
        callback(resultado3);
    }, 1000); // Leva 1 segundo
}

// Este aninhamento é o "Callback Hell".
// Cada função só é chamada após a anterior ser concluída.
primeiraFuncao(function(resultado1) {
    segundaFuncao(resultado1, function(resultado2) {
        terceiraFuncao(resultado2, function(resultado3) {
            console.log('\nResultado final de todas as operações:');
            console.log(resultado3);
        });
    });
});
