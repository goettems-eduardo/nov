let nota1=0
let nota2=10
let nota3=0
let nota4=10
let nota5=10
let nota=0
let ano="terceiro"
// coloque o ano do aluno em cima:(primeiro,segundo,terceiro)
nota = (nota1+nota2+nota3+nota4+nota5)/5

if(nota > 6 && ano === "primeiro"){console.log("Você foi aprovado para o segundo ano!");
}else if (nota > 6 && ano === "segundo"){console.log("Você foi aprovado para o terceiro ano!");
}else if (nota > 6 && ano === "terceiro"){console.log("Você se formou!");
}else if (nota >= 5 && nota < 7){console.log("Você esta em recuperação.")
}else{console.log("Você falhou.")}