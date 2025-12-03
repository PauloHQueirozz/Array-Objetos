//                    0              1              2
let artistas = ["Mariah Carey","Roberto Carlos","Simone"]
// console.log(artistas)

// .push - Adiciona no final
artistas.push("Adele")
// console.log(artistas)

// .unshift - Adiciona no início
artistas.unshift("Rihanna")
// console.log(artistas)

// .pop - Remove o último
artistas.pop()
// console.log(artistas)

// .shift - Remove o primeiro
artistas.shift()
// console.log(artistas)

// splice - Remover, Adicionar ou Substituir

//        0               1            2
// ["Mariah Carey","Roberto Carlos","Simone"]

// Remover
// artistas.splice(indiceQueInicia , quantosRemover)
//     Aponta para a Simone, indíce 2 - Quantos eu quero remover? 1
artistas.splice(2,1)
// console.log(artistas)

// Adicionar
// artistas.splice(indiceQueInicia , quantosRemover , itensQueQueroAdicionar)
artistas.splice(1, 0, "Elton John", "Roupa Nova", "Justin Bieber")
// console.log(artistas)

// Substituir
// artistas.splice(indiceQueInicia , quantosRemover , itensQueQueroAdicionar)
artistas.splice(2, 1, "Ivete Sangalo")
// console.log(artistas)
//         0             1               2                3                4
// [ 0 'Mariah Carey', 1 'Elton John', 2 'Ivete Sangalo', 3 'Justin Bieber', 4 'Roberto Carlos']

// Método Slice - Cria uma cópia sem mexer na array original
// let artistasCopia = artistas.slice(2)
// console.log(artistasCopia)
// array.slice(indiceQueInicia, indiceQueQuerParar) 
// O índice que eu quero parar, não é incluido no novo array

let artistasCopia = artistas.slice(1, 4)
// console.log(artistasCopia)

// Objetos { }
// Coleção de propriedades: chave e valor

let pessoa = {
    // chave: valor,
    nome: "Karynne",
    idade: 18,
    profissao: "dev",
    bebidaPreferida: "café"
}

// console.log(pessoa)
// console.log(pessoa.nome) // No objeto 'pessoa' acesse o nome
// console.log(pessoa.bebidaPreferida) // No objeto 'pessoa' acesse a bebidaPreferida
// console.log(pessoa.idade) // No objeto 'pessoa' acesse a idade

// let donaLuciaDaFeirinha = [ {objeto}, {objeto}, {objeto} ]

let donaLuciaDaFeirinha = [ 
    {
        vendedor: "Rita",
        produtos: ["cenoura", "batata", "beterraba"], // indice 0
        categoria: "legumes"
    }, 
    {
        vendedor: "Renê",
        produtos: ["abacate", "abacaxi","caqui"], // indice 1
        categoria: "frutas"
    }, 
    {
        vendedor: "Luciana",
        produtos: ["alface", "agrião", "coentro"], // indice 2
        categoria: "verduras"
    } 
]

// console.log(donaLuciaDaFeirinha)
// console.log(donaLuciaDaFeirinha[0]) // Pra acessar um item do array de objetos
// console.log(donaLuciaDaFeirinha[0].produtos)
console.log(donaLuciaDaFeirinha[0].produtos[1])