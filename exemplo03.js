// Exemplo 03 - Uso de Promises para evitar "Callback Hell"
// Função que retorna uma Promise simul
function obterDadosComPromise() {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            const dados = 'Dados obtidos com sucesso!';
            if (dados) {
                resolve(dados); // A promessa foi resolvida
            } else {
                reject('Erro ao obter dados'); // A promessa foi rejeitada
            }
        }, 2000);
    });
}
// Usando a função com Promises
obterDadosComPromise()
    .then(function(resultado) {
        console.log(resultado); // Será executado em caso de sucesso
    })
    .catch(function(erro) {
        console.error(erro); // Será executado em caso de falha
    });