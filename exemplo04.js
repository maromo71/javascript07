// Reutilizando a função 'obterDadosComPromise' do exemplo anterior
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
async function mostrarDados() {
    try {
        console.log('Esperando os dados...');
        const dados = await obterDadosComPromise(); // Pausa a execução aqui
        console.log(dados); // Esta linha só executa após a promessa ser resolvida
    } catch (erro) {
        console.error('Ocorreu um erro:', erro);
    }
}

mostrarDados();