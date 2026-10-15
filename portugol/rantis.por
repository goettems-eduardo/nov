programa
{
	inclua biblioteca Util --> ut
	
	funcao inicio()
	{ 
		logico pok = verdadeiro
		cadeia ass
		real tempo = 0
		real k = 0.00
		escreva("quanto tempo antes do lançamento?(maior que 5 e mneor que 20) \n")
		leia (tempo)
		enquanto(tempo < 5.00 ou tempo > 20){escreva("não pode ser tão pouco!(tem que ser maior que 5)\n")
		leia (tempo)
		}
		se(tempo >= 5 e tempo <= 20){ enquanto(tempo > -1){
		se(tempo > 0){
		limpa()
		escreva("contagem:",tempo)
		tempo = tempo - 1
		ut.aguarde(1000)
		}
		 senao se(tempo == 0){
		 limpa()	
		 escreva("Foguete lançado com sucesso!")
		 tempo = tempo -999999}
		 }
		}
	}
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 271; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */