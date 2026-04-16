import {
    renderTabela, salvarContato,
    editarContato, excluirContato
} from './controller/AgendaController.mjs';
// Expõe funções globalmente (necessário pois HTML usa onclick="...")
Object.assign(window, {
    renderTabela,
    salvarContato,
    editarContato,
    excluirContato,
});
// Inicializa a tabela ao carregar
document.addEventListener('DOMContentLoaded', renderTabela);