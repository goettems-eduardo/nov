let nome = "gabriel"

let paragrafo = document.getElementById("p1");
console.log(paragrafo)
paragrafo.innerText="aula dom alterando o texto do paragrafo"
let imagem2 = document.getElementById("im2");
imagem2.src = "https://picsum.photos/200"

let paragrafo2 = document.querySelector("#p2");//. para classe? # para id?
paragrafo2.innerHTML = "<strong>Paragrafo 2</strong> - Alterando o texto do parágrafo 2";