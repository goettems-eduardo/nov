let boot = true //verdadeiro;
let shoes = false //falso;
let decimal = 3.12
let text = "MARCUS... HE'S... FULL OF GREED! I THINK MY BRO IS ABOUT TO BREED!"
if(text== "MARCUS... HE'S... FULL OF GREED! I THINK MY BRO IS ABOUT TO BREED!")
console.log(boot)

let opcao=Number(prompt("selecione uma opção de 1-3"))
//let opcao2 = prompt("opção 2")
//console.log(typeof opcao2) o prompt armazena os valores digitados peolo usuarios como string para utlizar esses valores vamos precisar converter eles para o tipo especifico, ou seja, numero,inteiro, decimal ou qualquer outro tipo
switch(opcao){
    case 1:
        console.log("opção 1")
    break
    case 2:
        console.log("opção 2")
    break
     case 3:
        console.log("opção 3")
    break
    default:
        console.log("opção invalida")
}
alert("a opção selecionada foi:",opcao)