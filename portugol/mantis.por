programa
{
	inclua biblioteca Util -->ut
	
	funcao inicio()
	{
		cadeia nome
		logico pa = falso
		real salvo= 0.00
		real a = 0
		real meta = 0.00
		inteiro deps = 0
		real sobremeta = 0
		escreva("qual é seu nome?\n")
		leia(nome)
		
		escreva("qual é a meta que deseja alcançar?\n")
		
		leia (meta)
		enquanto (meta > salvo){
			escreva("quanto quer depositar ",nome,"? \n")
			leia (a)
			se(a <= 0){escreva("numero invalido.")}
			senao{salvo = salvo + a
			deps = deps + 1 
			escreva("total acumulado:",salvo,"\n",
			"total restante:",meta-salvo,"\n",
			"depositos feitos:",deps,"\n"
			)
			}
			se(meta < salvo){sobremeta = salvo - meta}
			limpa()
			escreva("parabéms meta alcançada! resumo: \n",
			"nome:",nome,"\n",
			"valor da meta:",meta,"\n",
			"total economizado:",salvo,"\n",
			"quantidades de depositos:",deps,"\n"
			)
			se(sobremeta > 0){escreva("você passou da meta por:",sobremeta)}
			}

		
	}
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 843; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */