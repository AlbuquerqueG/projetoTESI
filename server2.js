const http = require('http'); // Importa o módulo HTTP para criar um servidor
const fs = require('fs'); // Importa o módulo FS para ler arquivos do sistema

//let funcao = (res,res) => {} exemplo de função de callback

const server = http.createServer((req, res) => {   // Cria um servidor HTTP req= requisição, res= resposta
    console.log("metodo" + req.method) // Imprime o método da requisição (GET, POST, etc.) no console
    if (req.url == "/termos" && req.method == "GET") { // Verifica se a URL da requisição é igual a "termos" e o método é "GET"
        res.end(`<h1>Página de Termos de Uso</h1>`) // Envia uma resposta com um título indicando que é a página de termos de uso   
        return; // Encerra a execução da função para evitar que o restante do código seja executado
    }

    if (req.url == "/termos" && req.method == "POST") { // Verifica se a URL da requisição é igual a "termos" e o método é "GET"
        res.end(`<h1>Página de POST</h1>`) // Envia uma resposta com um título indicando que é a página de termos de uso   
        return; // Encerra a execução da função para evitar que o restante do código seja executado
    }
    

    if (req.url == "/sobre") { // Verifica se a URL da requisição é igual a "sobre"
        res.end(`<h1>Página Sobre</h1>`) // Envia uma resposta com um título indicando que é a página sobre nós
        return; // Encerra a execução da função para evitar que o restante do código seja executado
    }

    if (req.url == "/") {
        res.end(`<h1>Bem Vindo ao Meu Site</h1>`) // Envia uma resposta com um título de boas-vindas
         // Verifica se a URL da requisição é igual a "contato"
    }

})
server.listen(4000, ( ) => { // O servidor escuta na porta 4000 e executa a função de callback quando estiver pronto
    console.log('Servidor rodando na porta 4000'); // Imprime uma mensagem no console indicando que o servidor está rodando
})
   

//node --watch server2.js // Comando para iniciar o servidor e assistir por mudanças no arquivo server.js, reiniciando o servidor automaticamente quando houver alterações