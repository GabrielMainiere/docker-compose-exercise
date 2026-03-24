# Criando aplicação com o Composer

## Instruções

Para esta atividade iremos criar um ambiente utilizando Docker Compose para executar uma aplicação Node.js com banco Postgres, pgAdmin e um Nginx.

O aluno deverá criar manualmente os arquivos necessários, incluindo Dockerfile, docker-compose.yml, arquivo .env e configuração do nginx.

O projeto que deve ser utilizado está no repositório:

https://github.com/profdiegocb castro/programacao-web/tree/main/Backend/Knex/src

Dentro do repositório já existe um compose definido para o Postgres que pode ser reutilizado.

## O aluno deve entregar

1. Um Dockerfile para a aplicação do repositório
2. Um Dockerfile para o pgAdmin
3. Um container nginx que receba as requisições na porta 80 e encaminhe para a aplicação em node
4. Um docker-compose com as aplicações na mesma network
5. O Postgres deve usar volume para não perder os dados
6. O compose deve usar variáveis definidas em um arquivo .env
7. Prints que demonstrem os containers rodando
8. Print da aplicação funcionando pelo nginx
9. Print do pgadmin conectado ao banco

## Observação

A API base utilizada neste trabalho veio do repositório indicado no enunciado, e a atividade foi focada na dockerização e orquestração do ambiente.
