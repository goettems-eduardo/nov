programa
{
	
	funcao inicio()
	{	cadeia nome
		real idade
		logico Possuicoupon = falso
		real horas
		cadeia destino
		logico premisao = falso
		logico intern = falso
		logico progama = falso
		real dinheiro = 0.00
		 real desconto = 0.00
		 real subtotal = 0.00
		 real total = 0.00
		 real ssub = 0.00//subtotal usado para calcular
		  real pdp = 100.00//preço por passagem
		  real passagems = 0.00
		  logico passa = verdadeiro
		logico taxa = falso
		  escreva("nome da pessoa\n")
			leia(nome)
		  escreva("idade da pessoa\n")
			leia(idade)
		  escreva("destino da pessoa\n")	
			leia(destino)
		  escreva("quanto pagou\n")
			leia(dinheiro)
		  escreva("quantas passagems tem \n")
			leia(passagems)
			escreva("passaporte esta normal?(verdadeiro ou falso) \n")
			leia(passa)
			
			se (idade <18){escreva("tem premisão?(verdadeiro ou falso)\n") leia(premisao)}
			 
			se(passa==verdadeiro e idade >18 ou premisao == verdadeiro){
				ssub=passagems*pdp
				subtotal = subtotal+ssub
				escreva("pessoa esta no programa?(verdadeiro ou falso) \n")
				leia(progama)
				se(intern == verdadeiro){ssub = ssub+(12*ssub/100) taxa = verdadeiro desconto = desconto-12}
				se(progama == verdadeiro){ssub=ssub-(15*ssub/100) desconto = desconto+15}
				se(Possuicoupon == verdadeiro ou subtotal >= 1000){ssub=ssub-(10*ssub/100) desconto = desconto+10}
				dinheiro = dinheiro-ssub
				se (dinheiro < 0){escreva("não consegiu pagar")}
				senao{escreva("consegue pagar")}
				escreva("\nnome:",nome,"\nidade:",idade,"\ndestino:",destino,"\npassagems:",passagems,"\nsubtotal:",subtotal,"\ntaxa?\n",taxa,"\ndesconto:",desconto,"\nautorizado?\n",passa,
				"\ntroco/quanto falta:",dinheiro,"\nsituação da reserva:"				
				)
				se(dinheiro >= 0){escreva("tudo valido")}
				senao{escreva("boo-womp")}
				}
			senao {escreva("pessoa não tem premisão")}
	
		
	}
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 381; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */