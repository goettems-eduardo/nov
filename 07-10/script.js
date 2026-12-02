let botaoclaro = document.querySelector("#claro")
let campojogo = document.querySelector("#nome");
let campocat = document.querySelector("#cat");
let campopreco = document.querySelector("#preco");
let campodesc = document.querySelector("#descricao");
let campoautor = document.querySelector("#autor")


let visualnome = document.querySelector("#visualjogo")
let visualcat = document.querySelector("#visualcategoria")
let visualpreco = document.querySelector("#visualpreco")
let visualdesc = document.querySelector("#visualdesc");
let visualautor = document.querySelector("#visualautor");

let menerro = document.querySelector("#mensagemErro");
let listaItens = document.querySelector("#listaItens");
let div = document.querySelector("#div")

botaoclaro = addEventListener("click",claro)

function claro(){
var botaoc = document.querySelector("#claro")
botaoc.classList.toggle("escuro")
var element = document.getElementById("main");
element.classList.toggle("cb");
}