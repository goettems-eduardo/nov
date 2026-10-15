let motorista=String(prompt("qual é o nome do motorista"))
let tipo=Number(prompt("1 para moto 2 para carro 3 para utilitario"))
let horas=Number(prompt("quantas horas ficou?"))
let noite=false
let cadast=true
let p = String(prompt("cliente ficou a noite?"))
let k= String(prompt("cliente esta cadastrado"))
let desconto = 0
let preco = 0
let semdes = 0


switch(p){
    case "sim" || "s" ||"S" || "Sim" :
        noite === true
        break
        default:
            noite === false
            break
}
switch(k){
    case "sim" || "s" ||"S" || "Sim" :
        cadast === true
        break
        default:
            cadast === false
            break
}

if(tipo === 1){preco = preco+(horas*4)
    ; semdes=semdes+preco
}
if(tipo === 2){preco = preco+(horas*7)
    ; semdes=semdes+preco
}
if(tipo === 3){preco = preco+(horas*10)
    ; semdes=semdes+preco
}

if(cadast === true && horas >= 8){preco = preco-(20*preco/100)}
if(cadast === true && horas <= 7 && horas >= 4){preco = preco-(10*preco/100)}
if(cadast === false && horas >= 8){preco = preco-(5*preco/100)}

if(noite === true){preco= preco +25}

console.log(preco)