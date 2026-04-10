function escrever (x) {
    console.log("resultado: " + x);
}


function soma (a,b,functionescrever) {
    resultado = a + b;
    functionescrever(resultado);
}

soma(2,3,escrever);

//exemplo de função de callback, a função escrever é passada como argumento para a função soma, e é chamada dentro da função soma para exibir o resultado da soma.
//utilizado para evitar que a função soma retorne o resultado, e sim chame a função de callback para exibir o resultado.
//dessa forma não preciso mais editar a função soma para exibir o resultado, e sim apenas passar a função de callback como argumento
//objetivo nao precisar alterar a funcao principal