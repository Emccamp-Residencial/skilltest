class UsuarioModel {
    constructor() {
        this.apiUrl = 'https://localhost:7198/api/usuarios';
    }

    obterUsuarios(filtroAtivo = null) {
        let url = this.apiUrl;
        if (filtroAtivo !== null) {
            url += `?ativo=${filtroAtivo}`;
        }
        return fetch(url).then(res => {
            if (!res.ok) throw new Error('Erro ao listar usuários');
            return res.json();
        });
    }

    obterUsuario(id) {
        return fetch(`${this.apiUrl}/${id}`).then(res => {
            if (!res.ok) throw new Error('Usuário não encontrado');
            return res.json();
        });
    }

    criarUsuario(usuario) {
        return fetch(this.apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(usuario)
        }).then(res => {
            if (!res.ok) throw new Error('Erro ao criar usuário');
            return res.json();
        });
    }

    atualizarUsuario(id, usuario) {
        return fetch(`${this.apiUrl}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(usuario)
        }).then(res => {
            if (!res.ok) throw new Error('Erro ao atualizar usuário');
        });
    }

    excluirUsuario(id) {
        return fetch(`${this.apiUrl}/${id}`, {
            method: 'DELETE'
        }).then(res => {
            if (!res.ok) throw new Error('Erro ao inativar usuário');
        });
    }
}