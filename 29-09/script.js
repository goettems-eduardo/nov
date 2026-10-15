//linhas para defenir valores.
let camponome = document.querySelector("#nome");
let campocategoria = document.querySelector("#categoria");
let campopreco = document.querySelector("#preco");
let campodesc = document.querySelector("#descricao");

// linhas para indentificar os botões.
let botaovisualizar = document.querySelector("#visulizer")
let botaoaddicionar = document.querySelector("#adicionar")

//usado para mostrar o que nos escrevemos nas caixas.
let visualnome = document.querySelector("#visualnome")
let visualcat = document.querySelector("#visualcategoria")
let visualpreco = document.querySelector("#visualpreco")
let visualdesc = document.querySelector("#visualdescricao");

//a função usada para definir a mensagem erro, e a lista que vamos colocar novos elementos
let menerro = document.querySelector("#mensagemErro");
let listaItens = document.querySelector("#listaItens");

//da um jeito de acessar um função, nesse caso é quando nos clicamos em botões.(ação,função)
botaovisualizar.addEventListener("click", visualizar)
botaoaddicionar.addEventListener("click", adicionarItem)

//valida se o produto cadastrado tem todos os quadros prenchidos.
function validarcampos() {
    if (
        camponome.value == "" ||
        campocategoria.value == "" ||
        campopreco.value == "" ||
        campodesc.value == ""
    ) {
        //mostra a mensagem erro e manda essa informação devolta para a função (return falso || true)
        menerro.innerText = "Prencha todos os campos"
        return false;
    } else {
        //remove a mensagem erro quando todos os campos estão prenchidos, deixa a função continuar
        menerro.innerText = "";
        return true;
    }
}
//pergunta a função acima se todos estão prenchidos
function visualizar() {
    if (validarcampos() == false) {
        return;
    }
    //olha a mensagem que foi colocada no campo.
    let nome = camponome.value
    let catergoria = campocategoria.value
    let preco = campopreco.value
    let descricao = campodesc.value
    //e mostra ela usando o innertext no local de visualização.
    visualnome.innerText = nome
    visualcat.innerText = "Categoria" + catergoria
    visualpreco.innerText = `R$ ${preco}`
    visualdesc.innerText = descricao
}

function adicionarItem() {
    if (validarcampos() == false) {
        return
    }
    //mesma coisa
    let nome = camponome.value
    let catergoria = campocategoria.value
    let preco = campopreco.value
    let descricao = campodesc.value

    //cria um novo div e define os elementos.
    let novaCard = document.createElement("div")
    novaCard.className = "card"
    let tituloCard = document.createElement("h3")
    tituloCard.innnertext = nome
    let categoriaCard = document.createElement("p")
    categoriaCard.innerText = "Categoria: " + catergoria
    let precoCard = document.createElement("p")
    precoCard.innerText = "R$: " + preco
    let descricaoCard = document.createElement("p")
    descricaoCard.innerText = descricao

    //coloca tudo que foi criado no div novaCard
    novaCard.appendChild(tituloCard)
    novaCard.appendChild(categoriaCard)
    novaCard.appendChild(precoCard)
    novaCard.appendChild(descricaoCard)
    //coloca novaCard na lista de items
    listaItens.appendChild(novaCard)

    //limpa todos os campos para ser utilizado mais rapido.
    camponome.value = ""
    campocategoria.value = ""
    campopreco.value = ""
    campodesc.value = ""

    visualnome.innerText = "Nome do produto"
    visualcat.innerText = "Categoria"
    visualpreco.innerText = "R$0,00"
    visualdesc.innerText = "Descrição do produto"
    mensagemErro.innerText = ""
}