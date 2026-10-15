programa
{
	
	funcao inicio()
	{
		inteiro opcao = 0
		real primeiro= 0.00
		real segundo= 0.00
		real soma = 0.00
		escreva("escolha 1 para somar, 2 para subtrair, 3 para mutiplicar, 4 para dividir, 5 para calcular a media\n")
		leia(opcao)
		escolha(opcao){
			caso 1:
		escreva("qual é o primeiro valor para somar\n")
		leia(primeiro)
		escreva("qual é o segundo valor para somar\n")
		leia(segundo)
		soma = primeiro + segundo
		escreva("sua soma é:",soma)
		pare
		caso 2:
		escreva("qual é o primeiro valor para subitração\n")
		leia(primeiro)
		escreva("qual é o segundo valor para subitração\n")
		leia(segundo)
		soma = primeiro - segundo
		escreva("sua subtração é:",soma)
		pare
		caso 3:
		escreva("qual é o primeiro valor para multiplicar\n")
		leia(primeiro)
		escreva("qual é o segundo valor para mutiplicar\n")
		leia(segundo)
		soma = primeiro * segundo
		escreva("sua muiltiplicação é:",soma)
		pare
		caso 4:
		escreva("qual é o primeiro valor para dividir\n")
		leia(primeiro)
		escreva("qual é o segundo valor para dividir\n")
		leia(segundo)
		soma = primeiro / segundo
		escreva("sua divisão é:",soma)
		pare
		caso 5:
		escreva("qual é o primeiro valor para calcular\n")
		leia(primeiro)
		escreva("qual é o segundo valor para calcular\n")
		leia(segundo)
		soma =(primeiro + segundo)/210
		escreva("sua media é:",soma)
		pare
		caso contrario:
		escreva("bruh")
		
		}
	}
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 570; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */