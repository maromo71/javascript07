//Exemplo 01- Exemplo de callback simples

function obterDados(callback) {
    // Simula uma operação que leva 2 segundos
    setTimeout(function() {
        const dados = { nome: 'Maromo', id: 71 };
        // Executa o callback com os dados quando estiver pronto
        callback(dados);
    }, 2000);
}

function mostrarDados(dados) {
    console.log(dados);
}

// Passamos 'mostrarDados' como um callback
obterDados(mostrarDados);