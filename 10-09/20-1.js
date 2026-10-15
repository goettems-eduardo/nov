let usuario = String(prompt("qual é seu nome?"))
let ativo = true
let tentativas = 0
let nothi= 0
let tentativ = 0


while(tentativas < 3){
    let tipo = Number(prompt("pressione 1 para admistrador, 2 para professor e 3 para estundante"))
if (ativo = false) {
  alert("conta blocqueada")
}else if (tipo === 1) {
  ;{console.log("acesso permitido"); nothi= nothi+10; tentativas= tentativas+4}
}else if (tipo === 2) {
  ;{console.log("acesso permitido"); nothi= nothi+20; tentativas= tentativas+4 }
}else if (tipo === 3) {
  ;{console.log("acesso permitido"); nothi= nothi+30; tentativas= tentativas+4 }
}else {alert("tipo de usuario invalido");tentativas++;tentativ++}
}



if(tentativas === 3){alert("quantidade maxima de tentativas atingida")
}else if(nothi === 10){alert(usuario);
    alert("tipo de pessoa:adimistrador");
    alert("ativo:sim");
    alert(tentativ);
    alert("situação: acesso permitido")
}else if(nothi === 20){alert(usuario);
    alert("tipo de pessoa:professor")
    ;alert("ativo:sim");
    alert(tentativ);
    alert("situação: acesso permitido")
}else if(nothi === 30){alert(usuario);
    alert("tipo de pessoa:estudante");
    alert("ativo:sim");
    alert(tentativas)
    ;alert("situação: acesso permitido")}


/*while(tentativas < 3){
if (tentativas < 3) {
  System.out.println("Good day.");
}else if (time < 18) {
  System.out.println("Good day.");
  
}else if (time < 18) {
  System.out.println("Good day.");
  
}else if (time < 18) {
  System.out.println("Good day.");
  
}else if (time < 18) {
  System.out.println("Good day.");
  
}
if (time < 12) {
  System.out.println("Good morning.");
} else if (time < 18) {
  System.out.println("Good day.");
}else if (time < 18) {
  System.out.println("Good day.");
  
} else {
  System.out.println("Good evening.");
}
  }else if(tipo === 1 && tentativas < 3);{console.log("acesso permitido"); tentativas === 10 
}elseif(tipo === 2 && tentativas < 3);{alert("olá profesor"); tentativas === 20
}elseif(tipo === 3 && tentativas < 3);{alert("olá estudante"); tentativas === 30 */