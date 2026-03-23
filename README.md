# Projeto Users Api Node

### 📝 Descrição

Feito com o intuito de simular um sistema de controle de atividades acadêmicas, o projeto tem como objetivo permitir que alunos cadastrem suas atividades e que os coordenadores possam visualizar as mesmoas e aprovar ou recusar.

### 👀 Demonstração

#### Seção de Interação/Funcionalidade

**Cadastro**

Visão geral da tela de cadastro, o qual, o usuario deve indicar qual seu perfil.

<img src="produto/produto-cadastro.png" alt="Visão geral da tela de cadastro">

**Login**

Visão geral da tela de login, utilizando de validações das informações cadastradas.

<img src="produto/produto-login.png"
alt="Visão geal da tela de login">

**Cadastro Atividade**

Tela que permite, apenas os alunos, adicionar novas atividades.

<img src="produto/produto-novaTarefa.png"
alt="Tela de cadastro de atividades novas">

**Visualizar Atividades**

Tela que demonstra as atividades pendentes, os alunos vizualizam apenas as suas, os coordenadores a de todos.

_Aluno_

<img src="produto/produto-tarefasPendentes-aluno.png"
alt="Tela de vizualizar tarefas aluno">

_Coordenador_

<img src="produto/produto-tarefasPendentes-coordenador.png"
alt="Tela de vizualizar tarefas aluno">

_Responsividade_

<img src="produto/produto-tarefasPendentes-responsividade.png"
alt="Tela de vizualizar tarefas aluno">

### 💻 Tecnologias utilizadas

### Backend

- TypeScript
- Node.js
- Express
- CORS
- SQLite
- Sequelize
- Sessions
- Bcrypt
- Socket.io
- ts-node-dev (ambiente de desenvolvimento)

### Frontend

- HTML5
- CSS3
- TypeScript
- icomoon
- Socket.io
- Vite (ambiente de desenvolvimento front-end)

### Ferramentas de execução

- concurrently (executar back + front juntos)

### 🎯 Objetivos de aprendizado

- Praticar uso de diferentes ambientes de desenvolvimento como `Vite` e `ts-node-dev`.
- Uso do express para configuração de `rotas express`.
- Praticar o uso do `bcrypt` para criptografia de senhas.
- Pratica ao uso de `SQLite` com node a partir do `Sequelize`.
- Uso de `sessions` para armazenamento de dados.

### 📲 Instalação

1. Clone o repositório:

```bash
git clone https://github.com/Murilo-front/SCAA.git meu-projeto
```

2. Acesse a pasta do projeto:

```bash
cd meu-projeto
```

3. Instale as dependências:

```bash
npm install
```

4. Rodar o projeto:

- Backend:

```bash
npm start:back
```

- Front + Back juntos:

```bash
npm run dev
```
