# Poções e Soluções - Web Service

Este é um projeto de Web Service desenvolvido para a disciplina de Introdução ao Desenvolvimento Web. O objetivo é fornecer uma plataforma para a loja "Poções e Soluções", administrada por Anna Innabelle Merigold, permitindo a listagem, cadastro e remoção de poções mágicas.

## Tecnologias Utilizadas

* **Backend:** Node.js, Express
* **Banco de Dados:** SQLite (em memória) utilizando o ORM Sequelize
* **Frontend:** HTML5, CSS3, JavaScript Vanilla (com AJAX/Fetch API)

## Pré-requisitos

Para rodar este projeto, você precisará ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

## Como configurar e executar o projeto

1. **Clone o repositório ou extraia a pasta do projeto.**
2. **Abra o terminal** na pasta raiz do projeto.
3. **Instale as dependências** executando o comando: `npm install`
4. **Inicie o servidor** com o comando: `node server.js`
5. **Acesse a aplicação** no seu navegador padrão através da URL: `http://localhost:3001`

*(Nota: Caso a porta 3001 esteja ocupada, você pode alterá-la no final do arquivo server.js).*

## Funcionalidades

* **Página do Cliente:** Exibe a história da loja e a vitrine com as poções disponíveis no banco de dados.
* **Área de Administração:** Permite cadastrar novas poções (nome, descrição, caminho da imagem local ou URL e preço) e remover poções existentes.