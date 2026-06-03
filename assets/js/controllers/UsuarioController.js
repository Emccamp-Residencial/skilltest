class UsuarioController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this._filtroAtual = null;
        this.init();
    }

    init() {
        this.view.render();
        this.view.bindEvents(this);
        this.carregarUsuarios();
    }

    carregarUsuarios(filtroAtivo = null) {
        this._filtroAtual = filtroAtivo;
        this.model.obterUsuarios(filtroAtivo)
            .then(usuarios => this.view.renderTable(usuarios))
            .catch(err => alert('Erro ao carregar usuários: ' + err.message));
    }

    abrirNovoUsuario() {
        this.view.openModal(null);
    }

    abrirEdicaoUsuario(id) {
        this.model.obterUsuario(id)
            .then(usuario => this.view.openModal(usuario))
            .catch(err => alert('Erro ao buscar usuário: ' + err.message));
    }

    salvarUsuario() {
        const dados = this.view.getFormData();

        if (!dados.nome) {
            this.view.showModalAlert('O campo Nome é obrigatório.');
            return;
        }
        if (!dados.email) {
            this.view.showModalAlert('O campo E-mail é obrigatório.');
            return;
        }

        const id = this.view._editandoId;
        const operacao = id
            ? this.model.atualizarUsuario(id, dados)
            : this.model.criarUsuario(dados);

        operacao
            .then(() => {
                this.view.closeModal();
                this.carregarUsuarios(this._filtroAtual);
            })
            .catch(err => this.view.showModalAlert('Erro ao salvar: ' + err.message));
    }

    inativarUsuario(id) {
        this.model.excluirUsuario(id)
            .then(() => this.carregarUsuarios(this._filtroAtual))
            .catch(err => alert('Erro ao inativar usuário: ' + err.message));
    }
}