//criando servidor com express pela primeira vez, usando o comando npm init -y para criar o package.json e npm install express para instalar o express

import express from "express" // Importa o módulo Express para criar um servidor web
import Database from "./database.js" // Importa o módulo de banco de dados personalizado para gerenciar os dados do aplicativo
const app = express() // Cria uma instância do aplicativo Express
app.use(express.json()) // Middleware para analisar o corpo das requisições como JSON

const db = new Database() // Cria uma nova instância da classe Database para gerenciar os dados do aplicativo

//JSON ={JavaScript Object Notation} formato de dados leve e fácil de ler, usado para troca de informações entre cliente e servidor
//{"nome": "Guilherme", "idade": 25, "cidade": "Dourados"} --- exemplo de objeto JSON
//let objeto = {nome: "Guilherme", idade: 25, cidade: "Dourados"} // Cria um objeto JavaScript com informações pessoais


//let database = [
//   {
//   nome: "Guilherme",
//    idade: 35
//    },
 //   {
//    nome: "Maria",
//    idade: 28
//    }  
//]
//JSON.stringify(database) // Converte o array de objetos JavaScript em uma string JSON para facilitar a transmissão de dados entre cliente e servidor

//const = {nome, idade} = database[0] // Desestruturação para extrair os valores de nome e idade do primeiro objeto no array database 

app.get('/', (req, res) => { // Define uma rota para o caminho raiz ("/") usando o método GET
    res.json(db)// Envia uma resposta com o objeto JSON contendo informações
})
 

app.post('/', (req, res) => { // Define uma rota para o caminho raiz ("/") usando o método POST
    db.adicionar(req.body)
    res.end("dados enviados")  // Imprime o corpo da requisição no console para verificar os dados recebidos
})

app.put('/', (req, res) => { // Define uma rota para o caminho raiz ("/") usando o método PUT
    db.alterar(req.body)
    res.end("dados atualizados")  // Imprime o corpo da requisição no console para verificar os dados recebidos
    } // Encontra o índice do objeto no array que corresponde ao nome fornecido no corpo da requisição
)


app.listen(3000, () => { // O servidor escuta na porta 3000 e executa a função de callback quando estiver pronto
    console.log('Servidor rodando na porta 3000, http://localhost:3000'); // Imprime uma mensagem no console indicando que o servidor está rodando
})