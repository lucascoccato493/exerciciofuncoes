 function antecessor(num){ 
    console.log("o antecessor de 10 é")
    return num -1
}
console.log( antecessor(10))
console.log("__________________________\n")

 function sucessor(num){ 
    console.log("o sucessor de 10 é")
    return num +1
}
console.log( sucessor(10) )
console.log("__________________________\n")

function converterTemperatura(C){
    console.log("Á temperatura em Fahrenheit é ")
    return Fahrenheit = (C * 9/5) + 32
}

console.log(converterTemperatura(30));
console.log("__________________________\n")

function verificarIdade(idade){
  if(idade > 18){
        console.log("ele é")
        return "Maior de idade"
    }else{
        console.log("ele é")
        return "Menor de idade"
    }
}
console.log(verificarIdade(20));
console.log("__________________________\n")

function calcularDesconto(valor,perDesconto){
    console.log("O valor com o desconto é")
    return valor - valor / perDesconto
}
console.log(calcularDesconto(120,10));
console.log("__________________________\n")