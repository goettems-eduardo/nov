let texto_digitado = (prompt("digite um texto:"));
let idade = (prompt("digite sua idade: "))
let confimacao = confirm("você deseja ver o texto digitado?");


// number é utilizado quando queremos converter o valor digitado em número caso seja necessário

/*if(confimacao)
//if(confimacao === true)
  //if (confimacao) utilizar o ! para negar a condição ou seja confirmação for falsa o codigo if será executado.  
    {
        alert("o texto digitado foi:${nome}` e a idade digitada foi: ${idade}`")
alert("o texto digitado foi,{texto_digitado}`")
        if(texto_digitado > 10){alert("o numero digitado ")}
}else{alert("")}

switch(idade){
    case idade<18:
        alert("Você é menor que 18 anos.");
        break;
    case 18:
        alert("Você tem 18 anos.");
        break;
    case 19:
        alert("Você tem 19 anos.");
    break;
    default:
        alert("Você não tem 18 nem 19 anos.")

}*/
/*while(idade<18){
    alert("Você é menor de idade.");
    idade++;
}
alert("Você é maior de idade.");

/*for(let i=0;i<10,i++;){
    alert(`contagem: ${i}` )
}
//operadores logicos: && (E), || (ou), ! (não)

/*Operadores ariméticos: +,-,*,/,%,++,--
+ addition
- subtration
* muiltiplication
** Expoentiation(ES2016)
/ divisão
%  resto da divisão
++ increment
-- decrement

comparadores == === != !== > < >= <=
== igualdade valor
=== igualdade estrita valor e tipo
!= diferente valor
!== diferente estrito valor e tipo
> maior que
< menor que
>= maior ou igual a
<= menor ou igual a
*/

/*let pode_votar = idade >= 16 ? "você pode votar." : "você não pode votar.";
alert(pode_votar);
/*sem o tenario seria necessário fazer assim: if (idade >= 16)
{alert("você pode votar")
}else{alert("Você não pode votar")} */
alert (mensagem())
function mensagem(){
    return "olá mundo!";
}
(mensagem2());

alert (soma(5,10))
alert (soma(10,20))
function mensagem2(){alert("Olá mundo2!")
}
function soma(a,b){return a+b;}