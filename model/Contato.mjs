export class Contato {
    constructor({ id = null, nome, telefone }) {
        this.id = id ?? crypto.randomUUID();
        this.nome = nome;
        this.telefone = telefone;
    }

    static validar(dados) {
        const erros = [];
        if (!dados.nome?.trim()) erros.push('Nome é obrigatório');
        //if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email))
            //erros.push('E-mail inválido');
        return erros;
    }

}