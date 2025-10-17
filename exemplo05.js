fetch('https://api.github.com/users/maromo71')
    .then(function(response) {
        // O primeiro .then trata a resposta HTTP
        return response.json(); // Converte a resposta para o formato JSON
    })
    .then(function(data) {
        // O segundo .then lida com os dados já convertidos
        console.log(data);
    })
    .catch(function(error) {
        console.error('Falha na requisição:', error);
    });