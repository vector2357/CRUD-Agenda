import { Contato } from '../model/Contato.mjs';

const KEY = 'agenda';

export class AgendaService {
    listar() {
        const dados = localStorage.getItem(KEY);
        return dados ? JSON.parse(dados) : [];
    }

    buscarPorId(id) {
        return this.listar().find(u => u.id === id) ?? null;
    }

    salvar(dados) {
        const erros = Contato.validar(dados);
        if (erros.length) throw new Error(erros.join(' | '));
        const lista = this.listar();
        const contato = new Contato(dados);
        lista.push(contato);
        localStorage.setItem(KEY, JSON.stringify(lista));
        return contato;
    }

    atualizar(id, dados) {
        const erros = Contato.validar(dados);
        if (erros.length) throw new Error(erros.join(' | '));
        const lista = this.listar().map(u =>
            u.id === Number(id) ? { ...u, ...dados, id } : u
        );
        localStorage.setItem(KEY, JSON.stringify(lista));
    }

    excluir(id) {
        const lista = this.listar().filter(u => {
            return u.id !== Number(id);
        });   
        localStorage.setItem(KEY, JSON.stringify(lista));
    }
}