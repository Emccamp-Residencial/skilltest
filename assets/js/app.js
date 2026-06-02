$(document).ready(function() {
    const model = new UsuarioModel();
    const view = new UsuarioView();
    const controller = new UsuarioController(model, view);
});
