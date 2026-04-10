import {randomUUID} from "crypto"

//git init
//git remote add origin https://github.com/AlbuquerqueG/projetoTESI.git
//git push -u origin main
//git add
//git commit -m "primeiro commit"
//git push



class Database {
    database = []
    
    constructor (){}

    adicionar(item){
        const novoItem = {
            id: randomUUID(),
            nome: item.nome,
            idade: item.idade
        }
        this.database.push(novoItem)
    }

    buscar(){
        return this.database
    }  

    alterar(item){
        const {id, nome, idade} = item
        let index = this.database.findIndex(elemento => elemento.id == id)
        if (index == -1) {
            return "id não encontrado"
        }

        this.database[index].nome = nome
        this.database[index].idade = idade
        return "item atualizado"

    }
}


export default Database





