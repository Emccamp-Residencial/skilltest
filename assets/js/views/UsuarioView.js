class UsuarioView {
    constructor() {
        this.container = $('#app-container');
    }

    // Método principal para renderizar a tela inicial
    render() {
        let self = this;

        // Exibe um texto temporário informando como a página deve ser implementada, utilizando a classe UI
        const aviso = UI.alert('A tela de usuários deve ser construída aqui, utilizando os componentes gerados pela classe UI.', 'warning');
        self.container.html(aviso);

        // ====================================================================================
        // EXEMPLOS DE USO DA CLASSE UI (O candidato deve usar estes componentes para montar a tela)
        // ====================================================================================
        /*
        // Exemplo Genérico: Criar um botão
        const btnGenerico = UI.button('Texto do Botão', 'id-do-botao', 'btn btn-primary');

        // Exemplo Genérico: Criar um select
        const selectGenerico = UI.selectGroup('Rótulo do Select', 'id-select', [
            { value: 'op1', text: 'Opção 1' },
            { value: 'op2', text: 'Opção 2' }
        ]);

        // Exemplo Genérico: Criar uma tabela
        const tabelaGenerica = UI.table('id-tabela', ['Coluna A', 'Coluna B', 'Coluna C']);

        // Exemplo Genérico: Criar inputs para formulário
        const inputGenerico = UI.inputGroup('Rótulo', 'id-input', 'text', 'Texto de ajuda...');
        
        // Exemplo Genérico: Criar um modal
        const formHtml = \`<form id="form-generico">\${inputGenerico}</form>\`;
        const footerHtml = UI.button('Fechar', 'btn-fechar', 'btn btn-secondary" data-bs-dismiss="modal') + 
                           UI.button('Ação', 'btn-acao', 'btn btn-primary');
        const modalGenerico = UI.modal('id-modal', 'Título do Modal', formHtml, footerHtml);

        // Juntar os componentes criados e colocar na tela:
        // this.container.html(selectGenerico + btnGenerico + tabelaGenerica + modalGenerico);
        */
    }

    // TODO: Implementar os métodos abaixo para controle da tela

    renderTable(usuarios) {
        throw new Error("renderTable não implementado");
    }

    openModal() {
        throw new Error("openModal não implementado");
    }

    closeModal() {
        throw new Error("closeModal não implementado");
    }

    getFormData() {
        throw new Error("getFormData não implementado");
    }

    setFormData(usuario) {
        throw new Error("setFormData não implementado");
    }

    bindEvents(controller) {
        // Exemplo: $('#btn-novo').on('click', () => controller.abrirNovoUsuario());
        throw new Error("bindEvents não implementado");
    }

    criarModais() {
        // TODO: Criar e injetar os modais necessários na tela utilizando a classe UI
        throw new Error("criarModais não implementado");
    }

    inicializarEventos(controller) {
        // TODO: Vincular os eventos da interface (cliques de botões, formulários) aos métodos do controller
        throw new Error("inicializarEventos não implementado");
    }
}
