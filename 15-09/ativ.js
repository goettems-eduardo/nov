let number = Number(prompt("digite quando chegou na sinalera"))
let sair = false


for(sinal=number;sair === false;sinal++){
if(sinal < 3){alert ("carros estão passando,sinalera esta verde. quer passar?")
    let confirmacao = confirm("passar?")
    if(confirmacao == true){sair===true; break}
}
if (sinal === 3){alert("3 carros passaram e os outros pararam, sinalera esta amarela.")}
if (sinal === 5 || sinal === 4){alert("carros estão parados, sinalera esta vermelha.")}
if (sinal >= 6){ sinal = 0}

}
alert("passou da sinaleira")
