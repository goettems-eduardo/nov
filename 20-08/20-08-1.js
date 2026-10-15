let nome = String(prompt("coloque o nome do aluno"))
let nota = Number(prompt("coloque uma nota para o aluno (0-10)"))
let frequencia = Number(prompt("coloque a frenquencia do aluno(0-100)"))
let trabalho_entrege = true
let trabalho = String(prompt("aluno entregou o trabalho?(sim ou não)"))
switch(trabalho){
    case "sim" || "s" ||"S" || "Sim" :
        trabalho_entrege === true
        break
        default:
            trabalho_entrege === false
            break
}

if (nota >= 7 && frequencia >= 75 && trabalho_entrege === true){alert("aluno aprovado")
}else(alert("aluno não aprovado"))

console.log("nome do aluno:",nome," \nnota do aluno:",nota,"\nfrequencia:",frequencia)
switch(trabalho_entrege){
    case true:
        console.log("nome do aluno:",nome," \nnota do aluno:",nota,"\nfrequencia:",frequencia,"entregou o trabalho?","sim")
        break
        default:
            console.log("nome do aluno:",nome," \nnota do aluno:",nota,"\nfrequencia:",frequencia,"entregou o trabalho?","não")
}