# Teste de Conhecimento - Desenvolvedor Júnior

Bem-vindo(a) ao teste prático para a vaga de Desenvolvedor(a) Júnior!

## Objetivo
O objetivo deste teste é avaliar seus conhecimentos básicos no desenvolvimento de uma API RESTful utilizando C# (.NET Core) e a criação de uma interface Web utilizando JavaScript (Vanilla ou jQuery), HTML e Bootstrap (padrão MVC).

## O Projeto
O projeto está dividido em duas partes:

1.  **Backend (API):** Uma API ASP.NET Core Web API (localizada na pasta `SkillTestApi`).
2.  **Frontend (Web):** Uma interface simples (localizada na raiz, para ser servida no WAMP).

## Instruções

### 1. Backend (SkillTestApi)
Abra a solução na pasta `SkillTestApi` utilizando o **Visual Studio 2022**.

*   O projeto utiliza **Entity Framework Core In-Memory** para simular um banco de dados, você não precisa configurar um banco real.
*   Existe um controller chamado `UsuariosController`.
*   Sua tarefa é implementar as operações CRUD (Create, Read, Update, Delete) neste controller:
    *   **Listar Usuários:** Deve listar todos os usuários, aceitando um parâmetro opcional para filtrar entre usuários ativos e inativos.
    *   **Buscar Usuário:** Retornar um usuário pelo ID.
    *   **Criar Usuário:** Adicionar um novo usuário ao banco em memória.
    *   **Atualizar Usuário:** Alterar os dados (Nome, Email) de um usuário existente.
    *   **Excluir Usuário:** A exclusão deve ser **Lógica**. O usuário não deve ser apagado do banco, apenas ter sua propriedade `Ativo` definida como `false`.
*   Execute o projeto (Kestrel). Anote a porta que a API está rodando (ex: `https://localhost:7198`), você precisará dela no frontend.

### 2. Frontend (Raiz do Projeto)
Acesse a aplicação no seu navegador pelo endereço `http://localhost/skilltest/`.

Você encontrará a estrutura base de um micro framework MVC em JavaScript:
*   `assets/js/utils/UI.js`: Uma classe utilitária contendo métodos estáticos que retornam componentes HTML do Bootstrap como strings.
*   `assets/js/models/UsuarioModel.js`: Classe responsável por comunicar-se com a API.
*   `assets/js/views/UsuarioView.js`: Classe responsável por renderizar a tela e capturar as ações do usuário.
*   `assets/js/controllers/UsuarioController.js`: Classe que orquestra as chamadas entre View e Model.

**Suas tarefas no Frontend:**
1.  Na `UsuarioModel`, ajuste a URL da API para a porta correta que subiu no seu Visual Studio.
2.  Implemente a `UsuarioView` para desenhar a tela:
    *   Utilize a classe `UI` para criar uma barra de ferramentas (com o filtro de Ativos/Inativos e um botão "Novo Usuário").
    *   Utilize a classe `UI` para desenhar a Tabela que listará os usuários.
    *   Utilize a classe `UI` para criar um Modal de Cadastro/Edição.
3.  Implemente a comunicação HTTP no `UsuarioModel` para consumir sua API (usando `fetch` ou `$.ajax`).
4.  Implemente as lógicas no `UsuarioController` para amarrar os eventos da View com as requisições da Model (Listar, Filtrar, Salvar e Inativar usuário).

---

> [!TIP]
> **Dica:** Não utilize frameworks reativos (React, Vue, Angular) para este teste. O objetivo é avaliar seu domínio de JavaScript puro, DOM, jQuery e do padrão arquitetural MVC no cliente.

Boa Sorte!
