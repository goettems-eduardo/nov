let product = String(prompt("qual é o produto?"))
let preco = Number(prompt("quanto custa?"))
let quan = Number(prompt("quanto comprou"))
let desconto = 0
let total = 0
let promocao = true
let promo = String(prompt("tem promoção?"))
switch(promo){
    case "sim" || "s" ||"S" || "Sim" :
        promocao === true
        break
        default:
            promocao === false
            break
}



total = preco * quan

if(total >= 400 && promocao === true){desconto = desconto + 15; total= total-(15*total/100) 
}else if(total >= 200 && promocao === true){desconto =desconto + 10; total=total-(10*total/100)}

console.log("\nproduto:",product,"\nquantidade:",quan,"\npreço sem desconto",preco*quan,"\ndesconto:",desconto,"\ntotal:",total)