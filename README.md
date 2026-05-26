
Algoritmo "Funcionarios"

 

var

   funcionarios : vetor[1..10,1..4] de caractere

   opcao, i : inteiro

   nomeBusca : caractere

   encontrado : logico

 

inicio

 

repita

 

   escreval("===== MENU =====")

   escreval("1 - Cadastrar funcionarios")

   escreval("2 - Pesquisar funcionario pelo nome")

   escreval("3 - Exibir todos os funcionarios")

   escreval("4 - Sair")

   escreva("Escolha uma opcao: ")

   leia(opcao)

 

   escolha opcao

 

      caso 1

         para i de 1 ate 10 faca

            escreval("")

            escreval("Funcionario ", i)

 

            escreva("Nome: ")

            leia(funcionarios[i,1])

 

            escreva("Cargo: ")

            leia(funcionarios[i,2])

 

            escreva("Salario: ")

            leia(funcionarios[i,3])

 

            escreva("Data de admissao: ")

            leia(funcionarios[i,4])

         fimpara

 

      caso 2

         escreva("Digite o nome do funcionario: ")

         leia(nomeBusca)

 

         encontrado <- falso

 

         para i de 1 ate 10 faca

            se funcionarios[i,1] = nomeBusca entao

               escreval("")

               escreval("Funcionario encontrado!")

               escreval("Nome: ", funcionarios[i,1])

               escreval("Cargo: ", funcionarios[i,2])

               escreval("Salario: ", funcionarios[i,3])

               escreval("Data de admissao: ", funcionarios[i,4])

 

               encontrado <- verdadeiro

            fimse

         fimpara

 

         se encontrado = falso entao

            escreval("Funcionario nao encontrado.")

         fimse

 

      caso 3

         escreval("")

         escreval("===== LISTA DE FUNCIONARIOS =====")

 

         para i de 1 ate 10 faca

            escreval("")

            escreval("Funcionario ", i)

            escreval("Nome: ", funcionarios[i,1])

            escreval("Cargo: ", funcionarios[i,2])

            escreval("Salario: ", funcionarios[i,3])

            escreval("Data de admissao: ", funcionarios[i,4])

         fimpara

 

      caso 4

         escreval("Programa encerrado.")

 

      outrocaso

         escreval("Opcao invalida!")

 

   fimescolha

 

ate opcao = 4

 

fimalgoritmo


