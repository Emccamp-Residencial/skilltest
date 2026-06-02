class UsuarioController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Inicialização
        this.init();
    }

    init() {
        this.view.render();
        // TODO: Fazer o load inicial dos usuários e popular a tabela
        // TODO: Configurar os eventos da view (cliques nos botões)
    }

    // TODO: Implementar métodos de controle
    
    carregarUsuarios(filtroAtivo = null) {
        throw new Error("carregarUsuarios não implementado");
    }

    abrirNovoUsuario() {
        throw new Error("abrirNovoUsuario não implementado");
    }

    abrirEdicaoUsuario(id) {
        throw new Error("abrirEdicaoUsuario não implementado");
    }

    salvarUsuario() {
        throw new Error("salvarUsuario não implementado");
    }

    inativarUsuario(id) {
        throw new Error("inativarUsuario não implementado");
    }
}
