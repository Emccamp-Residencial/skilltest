
class UI {
    // Retorna o HTML de um botão do Bootstrap
    static button(text, id, classes = 'btn btn-primary') {
        return `<button type="button" id="${id}" class="${classes}">${text}</button>`;
    }

    // Retorna o HTML de uma tabela vazia com as colunas especificadas
    static table(id, headers) {
        let ths = headers.map(h => `<th>${h}</th>`).join('');
        return `
            <table class="table table-striped table-hover" id="${id}">
                <thead>
                    <tr>${ths}</tr>
                </thead>
                <tbody>
                </tbody>
            </table>
        `;
    }

    // Retorna o HTML de um campo de formulário do Bootstrap
    static inputGroup(label, id, type = 'text', placeholder = '') {
        return `
            <div class="mb-3">
                <label for="${id}" class="form-label">${label}</label>
                <input type="${type}" class="form-control" id="${id}" placeholder="${placeholder}">
            </div>
        `;
    }

    // Retorna o HTML de um select
    static selectGroup(label, id, options) {
        let opts = options.map(o => `<option value="${o.value}">${o.text}</option>`).join('');
        return `
            <div class="mb-3">
                <label for="${id}" class="form-label">${label}</label>
                <select class="form-select" id="${id}">
                    ${opts}
                </select>
            </div>
        `;
    }

    // Retorna o HTML de um modal do Bootstrap
    static modal(id, title, bodyHtml, footerHtml) {
        return `
            <div class="modal fade" id="${id}" tabindex="-1" aria-labelledby="${id}Label" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="${id}Label">${title}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            ${bodyHtml}
                        </div>
                        <div class="modal-footer">
                            ${footerHtml}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Retorna o HTML de um alerta do Bootstrap
    static alert(message, type = 'info') {
        return `<div class="alert alert-${type}" role="alert">${message}</div>`;
    }
}
