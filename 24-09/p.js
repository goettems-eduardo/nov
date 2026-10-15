let botaovizualizar = document.querySelector("#vizualizar")
let botaopostar = document.querySelector("#send")


botaovizualizar.addEventListener("click",olhar)

botaopostar.addEventListener("click",mandar)

function olhar(){
    let camponome = document.querySelector("#nome")
    let campoassunto = document.querySelector("#assunto")
    let campomeansagem = document.querySelector("#mensagem")

    let lugarnome = document.querySelector("#lugarnome")
    let lugarassunto = document.querySelector("#lugarassunto")
    let lugartexto = document.querySelector("#lugartexto")
    if(camponome.value == "" || campoassunto.value == ""){
        const pp = document.createElement("p");
        pp.innerText = "Tem que ter nome e assunto.";
       document.getElementById("mandar").appendChild(pp);
    }else{
    lugarassunto.innerText = campoassunto.value
    lugarnome.innerText = camponome.value
    lugartexto.innerText = campomeansagem.value}
}
function mandar(){
    let camponome = document.querySelector("#nome")
    let campoassunto = document.querySelector("#assunto")
    let campomeansagem = document.querySelector("#mensagem")
     if(camponome.value == "" || campoassunto.value == ""){
        const pp = document.createElement("p");
        pp.innerText = "Tem que ter nome e assunto.";
       document.getElementById("mandar").appendChild(pp);
    }else{
    const para = document.createElement("h3")
    para.innerHTML = camponome.value
    document.getElementById("HELL2").appendChild(para);
    const pera = document.createElement("h3")
    pera.innerHTML = campoassunto.value
    document.getElementById("HELL2").appendChild(pera);
    const pira = document.createElement("p")
    pira.innerHTML = campomeansagem.value
    document.getElementById("HELL2").appendChild(pira);
    }
}