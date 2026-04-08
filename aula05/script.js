// function saudacao(){
//     console.log('Olá, estudantes');
// }

// saudacao();


// function verificarPar(){
//     let entrada = parseInt(prompt('Digite um número:'));

//     if (isNaN(entrada)) { // -> isNaN significa "is Not a Number"
//         alert('Por favor, digite um número válido.');
//         return; // Esse return interrompe a função
//     }
//     if(entrada % 2 == 0){
//         alert(`O número ${entrada} é par`);
//     } else{
//         alert(`O número ${entrada} é ímpar`);
//     }
// }
// verificarPar();
// verificarPar();
// verificarPar();



// let resultado = 0;

// function somar(n1, n2){
//     resultado = n1 + n2
// }

// function mostrar(mensagem){
//     console.log(`A soma entre ${mensagem}`)
// }

// somar(1,2);
// mostrar(2);



// function calculadora(primeiroNumero, segundoNumero, operacao){
//     if (operacao == '+'){
//         return primeiroNumero + segundoNumero
//     }else if (operacao == '-'){
//         return primeiroNumero - segundoNumero
//     }else if (operacao == '*'){
//         return primeiroNumero * segundoNumero
//     }else if (operacao == '/'){
//         return primeiroNumero / segundoNumero
//     }else{
//         return 0;
//     }
// }

// console.log(calculadora(10, 8, '-'))



function subtracao(n1, n2){
    if (n1 > n2){
        return n1 - n2;
    }else if (n2 > n1){
        return n2 - n1;
    }else{
        return 0;
    }
}
console.log(subtracao(5, 10))