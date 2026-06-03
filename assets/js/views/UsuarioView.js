class UsuarioView {
    constructor() {
        this.container = $('#app-container');
        this._editandoId = null;
    }

    render() {
        // Toolbar: filtro + botão novo
        const filtro = UI.selectGroup('Filtrar por status', 'filtro-ativo', [
            { value: '', text: 'Todos' },
            { value: 'true', text: 'Ativos' },
            { value: 'false', text: 'Inativos' }
        ]);

        const btnNovo = UI.button('+ Novo Usuário', 'btn-novo', 'btn btn-primary');

        const toolbar = `
            <div class="d-flex align-items-end gap-3 mb-4">
                <div style="min-width:200px">${filtro}</div>
                <div class="mb-3">${btnNovo}</div>
            </div>
        `;

        const tabela = UI.table('tabela-usuarios', ['ID', 'Nome', 'E-mail', 'Status', 'Ações']);

        // Modal de cadastro/edição
        const formBody = `
            <div id="modal-alert"></div>
            ${UI.inputGroup('Nome', 'input-nome', 'text', 'Nome completo')}
            ${UI.inputGroup('E-mail', 'input-email', 'email', 'email@exemplo.com')}
            ${UI.selectGroup('Status', 'input-ativo', [
                { value: 'true', text: 'Ativo' },
                { value: 'false', text: 'Inativo' }
            ])}
        `;

        const footerModal =
            UI.button('Cancelar', 'btn-modal-cancelar', 'btn btn-secondary" data-bs-dismiss="modal') +
            UI.button('Salvar', 'btn-salvar', 'btn btn-primary');

        const modal = UI.modal('modal-usuario', 'Usuário', formBody, footerModal);

        this.container.html(toolbar + tabela + modal);
    }

    renderTable(usuarios) {
        const tbody = $('#tabela-usuarios tbody');
        tbody.empty();

        if (!usuarios || usuarios.length === 0) {
            tbody.html('<tr><td colspan="5" class="text-center text-muted">Nenhum usuário encontrado.</td></tr>');
            return;
        }

        usuarios.forEach(u => {
            const badge = u.ativo
                ? '<span class="badge bg-success">Ativo</span>'
                : '<span class="badge bg-secondary">Inativo</span>';

            const btnEditar = UI.button('Editar', `btn-editar-${u.id}`, 'btn btn-sm btn-outline-primary btn-editar');
            const btnInativar = u.ativo
                ? UI.button('Inativar', `btn-inativar-${u.id}`, 'btn btn-sm btn-outline-danger btn-inativar')
                : '';

            tbody.append(`
                <tr>
                    <td>${u.id}</td>
                    <td>${u.nome}</td>
                    <td>${u.email}</td>
                    <td>${badge}</td>
                    <td class="d-flex gap-1">
                        <span data-id="${u.id}">${btnEditar}</span>
                        <span data-id="${u.id}">${btnInativar}</span>
                    </td>
                </tr>
            `);
        });
    }

    openModal(usuario = null) {
        this._editandoId = usuario ? usuario.id : null;
        $('#modal-alert').html('');

        if (usuario) {
            $('#modal-usuarioLabel').text('Editar Usuário');
            this.setFormData(usuario);
        } else {
            $('#modal-usuarioLabel').text('Novo Usuário');
            this.clearForm();
        }

        const modal = new bootstrap.Modal(document.getElementById('modal-usuario'));
        modal.show();
    }

    closeModal() {
        const modalEl = document.getElementById('modal-usuario');
        const modal = bootstrap.Modal.getInstance(modalEl);
        if (modal) modal.hide();
    }

    getFormData() {
        return {
            nome: $('#input-nome').val().trim(),
            email: $('#input-email').val().trim(),
            ativo: $('#input-ativo').val() === 'true'
        };
    }

    setFormData(usuario) {
        $('#input-nome').val(usuario.nome);
        $('#input-email').val(usuario.email);
        $('#input-ativo').val(String(usuario.ativo));
    }

    clearForm() {
        $('#input-nome').val('');
        $('#input-email').val('');
        $('#input-ativo').val('true');
    }

    showModalAlert(mensagem, tipo = 'danger') {
        $('#modal-alert').html(UI.alert(mensagem, tipo));
    }

    bindEvents(controller) {
        // Botão novo usuário
        this.container.on('click', '#btn-novo', () => controller.abrirNovoUsuario());

        // Filtro
        this.container.on('change', '#filtro-ativo', () => {
            const val = $('#filtro-ativo').val();
            const filtro = val === '' ? null : val === 'true';
            controller.carregarUsuarios(filtro);
        });

        // Botão salvar no modal
        this.container.on('click', '#btn-salvar', () => controller.salvarUsuario());

        // Botões editar (delegação)
        this.container.on('click', '.btn-editar', function () {
            const id = $(this).closest('span[data-id]').data('id');
            controller.abrirEdicaoUsuario(id);
        });

        // Botões inativar (delegação)
        this.container.on('click', '.btn-inativar', function () {
            const id = $(this).closest('span[data-id]').data('id');
            if (confirm('Deseja inativar este usuário?')) {
                controller.inativarUsuario(id);
            }
        });
    }

    // Mantidos para compatibilidade com a estrutura original
    criarModais() { /* modais já criados no render() */ }
    inicializarEventos(controller) { this.bindEvents(controller); }
}