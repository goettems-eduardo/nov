programa
{
	
	funcao inicio()
	{
		real preco = 0.00
		inteiro op = 0
		cadeia nome = "a"
		inteiro quan = 0
		logico a = falso
		inteiro ham = 0
		inteiro ca = 0
		inteiro batata = 0
		inteiro refri = 0
		inteiro combo = 0
		
		escreva("escreva seu nome:\n")
		leia(nome)
		escreva("quantos items você deseja?\n")
		leia(quan)
		escreva(" -------------------------\n")
		escreva("  menu\n")
		escreva(" -------------------------\n")
		escreva(" 1-hamburger - R$ 18,00\n -------------------------\n")
		escreva(" 2-cachorro quente - R$ 12,00\n -------------------------\n")
		escreva(" 3- batata frita - R$ 10,00\n -------------------------\n")
		escreva(" 4-refrigerante - R$ 6,00\n -------------------------\n")
		escreva(" 5-combo completo - R$ 35,00\n -------------------------\n")
		enquanto(quan >= 1){
		leia(op)
		escolha(op){
			caso 1:
			escreva("hamburger escolido\n")
			preco =  preco + 18
			escreva("quantos falta para ordernar:",quan," total por enquanto:",preco,"\n")
			quan = quan - 1
			ham = ham+1
			pare
			caso 2:
			escreva("cachorro quente escolido\n")
			preco =  preco + 12
			escreva("quantos falta para ordernar:",quan," total por enquanto:",preco,"\n")
			quan = quan - 1
			ca = ca+1
			pare
			caso 3:
			escreva("batata frita escolido\n")
			preco =  preco + 10
			escreva("quantos falta para ordernar:",quan," total por enquanto:",preco,"\n")
			quan = quan - 1
			batata = batata+1
			pare
			caso 4:
			escreva("refrigerante escolido\n")
			preco =  preco + 6
			escreva("quantos falta para ordernar:",quan," total por enquanto:",preco,"\n")
			quan = quan - 1
			refri = refri+1
			pare
			caso 5:
			escreva("combo completo escolido\n")
			preco =  preco + 35
			escreva("quantos falta para ordernar:",quan," total por enquanto:",preco,"\n")
			quan = quan - 1
			combo = combo + 1
			pare
		caso contrario:
		escreva("bruh")
			
			}
		}
			escreva("___________________\n")
			escreva("\n      PAGO\n")
			escreva("___________________\n")
			se(ham > 0){escreva(ham," hamburgers ","R$",18*ham, "\n")}
			se(ca > 0){escreva(ca," cachorro quente ","R$",12*ca, "\n")}
			se(batata > 0){escreva(batata," batata ","R$",10*batata, "\n")}
			se(refri > 0){escreva(refri," refrigerante ","R$",6*refri, "\n")}
			se(combo > 0){escreva(combo," combo ","R$",35*combo, "\n")}
			escreva("total:",preco)

			
	}
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 1837; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */