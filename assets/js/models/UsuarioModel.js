class UsuarioModel {
    constructor() {
        // Altere a porta caso o Kestrel inicie em uma porta diferente
        this.apiUrl = 'https://localhost:7198/api/usuarios'; // Ajuste conforme porta gerada (ex: 5001, 7000)
    }

    // TODO: Implementar métodos para se comunicar com a API
    
    obterUsuarios(filtroAtivo = null) {
        // Exemplo: usar fetch para buscar dados da API
        throw new Error("obterUsuarios não implementado");
    }

    obterUsuario(id) {
        throw new Error("obterUsuario não implementado");
    }

    criarUsuario(usuario) {
        throw new Error("criarUsuario não implementado");
    }

    atualizarUsuario(id, usuario) {
        throw new Error("atualizarUsuario não implementado");
    }

    excluirUsuario(id) {
        throw new Error("excluirUsuario não implementado");
    }
}
