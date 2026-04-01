// var umNumero = 5

// if (umNumero == 5) {
//     console.log('Verá esta mensagem!')
// }

// if (umNumero == 5) {
//     console.log('Não verá esta mensagem')
// }



// var umaCor = 'Vermelho'

// if (umaCor == 'Vermelho') {
//     console.log('A cor é vermelho')
// } else {
//     console.log('A cor não é vermelho')
// }



// let nomeUsuario = prompt('Insira seu nome:')

// if (nomeUsuario == '') {
//     alert('Nome não fornecido');
//     let nomeUsuario = prompt('Por favor, insira seu nome:')
// } else {
//     alert(`Nome inserido ${nomeUsuario}`)
// }



// let combustivel = prompt('Diga qual o tipo de combustível:')

// if (combustivel == 'GNV') {
//     alert('O carro é movido a gás');
// }
// else if (combustivel == 'Gasolina') {
//     alert('O carro é movido a gasolina');
// }
// else if (combustivel == 'Álcool') {
//     alert('O carro é movido a álcool');
// } else {
//     alert('O carro só pode ser elétrico');
// }



// let numero = prompt('Digite um número:')

// if (numero == 1){
//     alert('Número um')
// }
// else if (numero == 2){
//     alert('Número dois')
// }
// else if (numero == 3){
//     alert('Número três')
// }
// else if (numero == 4){
//     alert('Número quatro')
// }
// else if (numero == 5){
//     alert('Número cinco')
// } else{
//     alert('Digite um valor de 1 a 5!')
// }



// let numero = parseInt(prompt('Digite um número de 1 a 100'))

// if (numero <= 10){
//     console.log(`Número inserido ${numero}`)
//     alert('Esse número está no intervalo entre 1 e 10')
// }
// else if(numero >= 11 && numero <= 20){
//     console.log(`Número inserido ${numero}`)
//     alert('Esse número está no intervalo entre 11 e 20')
// }
// else if (numero >= 21 && numero <= 30){
//     console.log(`Número inserido ${numero}`)
//     alert('Esse número está no intervalo entre 21 e 30')
// }
// else if (numero >= 31 && numero <= 40){
//     console.log(`Número inserido ${numero}`)
//     alert('Esse número está no intervalo entre 31 e 40')
// }
// else if (numero >= 41 && numero <= 50){
//     console.log(`Número inserido ${numero}`)
//     alert('Esse número está no intervalo entre 41 e 50')
// }
// else if (numero >= 51 && numero <= 60){
//     console.log(`Número inserido ${numero}`)
//     alert('Esse número está no intervalo entre 51 e 60')
// }
// else if (numero >= 61 && numero <= 70){
//     console.log(`Número inserido ${numero}`)
//     alert('Esse número está no intervalo entre 61 e 70')
// }
// else if (numero >= 71 && numero <= 80){
//     console.log(`Número inserido ${numero}`)
//     alert('Esse número está no intervalo entre 71 e 80')
// }
// else if (numero >= 81 && numero <= 90){
//     console.log(`Número inserido ${numero}`)
//     alert('Esse número está no intervalo entre 81 e 90')
// }
// else if (numero >= 91 && numero <= 100){
//     console.log(`Número inserido ${numero}`)
//     alert('Esse número está no intervalo entre 91 e 100')
// } else {
//     alert('Insira um número entre 1 e 100!')
// }



let idade = parseInt(prompt('Inserir idade:'));

if (idade < 18){
    alert('É jovem');
}
else if ((idade >= 18) && (idade < 60)){
    alert('É adulto');
}
else {
    alert('É idoso');
}

// && (And) e || (Or)