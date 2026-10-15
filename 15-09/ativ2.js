numero = Number(prompt("digite 1 para facil 2 para medio e 3 para dificil"))
hp = Number(100)
enemyhp = Number(7)
enemydmg = numero * 15
pocao = 3
turno = 0
turnot = 0
switch(numero)
{   case 3:
    alert("dificuldade eascolida dificil")
    while(hp > 0 && enemyhp > 0){
    let confirmacao = confirm(`seu turno pressione ok para attacar ou cancellar para usar uma poção você tem:${pocao},seu hp é ${hp}`)
    if (confirmacao === true){enemyhp-- ;(crit())
    }else if(pocao > 0 && confirmacao === false){hp=100; pocao--
    }else{alert`acabou as poções. attacou invez disso.`;enemyhp--}

    if (turno <= 3){alert(`enemigo attaca deu ${enemydmg} de dano.`);hp = hp-enemydmg; turno++
    }else{turno = 0; hp = hp/4;alert(`enemigo usou um attaque especial! deu ${hp*3}dano!`)}
    if(hp >= 101){hp = 100;hp = hp-enemydmg*2}
    turnot++
}
        break

    case 2:
    alert("dificuldade escolida medio")
    while(hp > 0 && enemyhp > 0){
    let confirmacao = confirm(`seu turno pressione ok para attacar ou cancellar para usar uma poção você tem:${pocao},seu hp é ${hp}`)
    if (confirmacao === true){enemyhp--; (crit())
    }else if(pocao > 0 && confirmacao === false){hp=100; pocao--
    }else{alert`acabou as poções. attacou invez disso.`;enemyhp--}

    if (turno <= 3){alert(`enemigo attaca deu ${enemydmg} de dano.`);hp = hp-enemydmg; turno++
    }else{turno = 0; hp = hp/2;alert(`enemigo usou um attaque especial! deu ${hp}dano!`)}
    if(hp >= 101){hp = 100;hp = hp-enemydmg*2}
    turnot++
}
        break

    case 1:
    alert("dificuldade escolida facil")
    while(hp > 0 && enemyhp > 0){
    let confirmacao = confirm(`seu turno pressione ok para attacar ou cancellar para usar uma poção você tem:${pocao},seu hp é ${hp}`)
    if (confirmacao === true){enemyhp--; (crit())
    }else if(pocao > 0 && confirmacao === false){hp=100; pocao--
    }else{alert`acabou as poções. attacou invez disso.`;enemyhp--}

    if (turno <= 3){alert(`enemigo attaca deu ${enemydmg} de dano.`);hp = hp-enemydmg; turno++
    }else{turno = 0; hp = hp/2;alert(`enemigo usou um attaque especial! deu ${hp}dano!`)}
    if(hp >= 101){hp = 100;hp = hp-enemydmg*2}
    turnot++
}
    break

}






function crit(){
    egg = Math.random() * (0 + 1.00000001) + 0
    if(egg > 0.9){alert("acerto critico!");enemyhp--}
}

let vetor=[1, 2, 3];
for(let i=1;i<vetor.length;i++){
    if(vetor[i] === 1){if(enemyhp === 0 && hp > 0){alert("você ganhou!")
}else if(hp === 0 && enemyhp > 0){alert("você perdeu.")
}else{alert("empatou.")}}
    if(vetor[i] === 2){alert(`hp restante:${hp},poções restantes:${pocao}, turnos levados:${turnot}.`)}
    if(vetor[i] === 3){alert(`quantos hits faltava:${enemyhp},dano dado ${turnot*(enemydmg*number)}.`)}
}