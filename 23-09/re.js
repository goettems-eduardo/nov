//selecionar o botão
let botaoAtualizar = document.querySelector("#atualizar")
//pegamos o botão e armazenamos na variavel botaoatulizar

//criar um evento quando o botão for pressionado
botaoAtualizar.addEventListener("click", AtualizarPerfil)
//o botão vai ficar espoerando um click e quando houver o click chama a função atualizar perfil

function AtualizarPerfil() {
    let campoNome = document.querySelector("#nome")
    let campoProf = document.querySelector("#profissao")
    let campoCid = document.querySelector("#cidade")
    let campoDesc = document.querySelector("#descricao")
    //localizando os campos do formulario e armazenando eles nas variaveis
    let nomePerfil = document.querySelector("#nomePerfil")
    let profPerfil = document.querySelector("#profissaoPerfil")
    let cidadePerfil = document.querySelector("#cidadePerfil")
    let descricaoPerfil = document.querySelector("#descricaoPerfil")
    if (campoNome.value == "") {
        nomePerfil.innerText = "informe um nome";
    } else { nomePerfil.innerText = campoNome.value }
    profPerfil.innerText = campoProf.value
    cidadePerfil.innerText = campoCid.value
    descricaoPerfil.innerText = campoDesc.value
}