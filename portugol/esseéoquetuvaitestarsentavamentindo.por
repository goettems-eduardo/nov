programa
{
	inclua biblioteca Util --> ut
	
	funcao inicio()
	{
	inteiro ESCOLHA = 0
	escreva("qual opção você quer?\n",
	"1-calculadora, 2-lancheria, 3-simulador de espaço nave,4-controle de meta de economia\n")
	leia(ESCOLHA)
	escolha(ESCOLHA){
		caso 1:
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
		pare
		}
		caso 2:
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
		caso 3:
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
		pare
		caso 4:
		cadeia none
		real salvo= 0.00
		real gha = 0
		real meta = 0.00
		inteiro deps = 0
		real sobremeta = 0
				escreva("qual é seu nome?\n")
		leia(none)
		
		escreva("qual é a meta que deseja alcançar?\n")
		
		leia (meta)
		enquanto (meta > salvo){
			escreva("quanto quer depositar ",none,"? \n")
			leia (gha)
			se(gha <= 0){escreva("numero invalido.")}
			senao{salvo = salvo + gha
			deps = deps + 1 
			escreva("total acumulado:",salvo,"\n",
			"total restante:",meta-salvo,"\n",
			"depositos feitos:",deps,"\n"
			)
			}
			se(meta < salvo){sobremeta = salvo - meta}
			limpa()
			escreva("parabéms meta alcançada! resumo: \n",
			"nome:",none,"\n",
			"valor da meta:",meta,"\n",
			"total economizado:",salvo,"\n",
			"quantidades de depositos:",deps,"\n"
			)
			se(sobremeta > 0){escreva("você passou da meta por:",sobremeta)}
			}
	
		}
		
	
	}
}
/* $$$ Portugol Studio $$$ 
 * 
 * Esta seção do arquivo guarda informações do Portugol Studio.
 * Você pode apagá-la se estiver utilizando outro editor.
 * 
 * @POSICAO-CURSOR = 4860; 
 * @PONTOS-DE-PARADA = ;
 * @SIMBOLOS-INSPECIONADOS = ;
 * @FILTRO-ARVORE-TIPOS-DE-DADO = inteiro, real, logico, cadeia, caracter, vazio;
 * @FILTRO-ARVORE-TIPOS-DE-SIMBOLO = variavel, vetor, matriz, funcao;
 */