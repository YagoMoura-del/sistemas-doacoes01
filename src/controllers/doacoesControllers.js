const doacaoModel = require('../models/doacoesModels');

exports.getDoacoes = async (req, res) => {
    try {
        const doacoes = await doacaoModel.findAll();
        res.json(doacoes);
    } catch (err) {
        console.error('Erro ao buscar doações: ', err);
        res.status(500).json({ error: 'Erro interno ao buscar doações' });
    }
};

exports.createDoacao = async (req, res) => {
    const { qtd_leite, data_registro, id_turma, id_usuario } = req.body;
    if (!qtd_leite || !data_registro || !id_turma || !id_usuario) {
        return res.status(400).json({ error: "Quantidade de leite, data de registro, ID da turma e ID do usuário são obrigatórios" });
    }
    try {
        const novaDoacao = await doacaoModel.create(qtd_leite, data_registro, id_turma, id_usuario);
        res.status(201).json(novaDoacao);
    } catch (err) {
        console.error('Erro ao criar doação', err);
        res.status(500).json({ error: "Erro interno ao criar doação" });
    }
};

exports.updateDoacao = async (req, res) => {
    const { id } = req.params;
    const { qtd_leite, data_registro, id_turma, id_usuario } = req.body;
    
    if (!qtd_leite || !data_registro || !id_turma || !id_usuario) {
        return res.status(400).json({ error: 'Quantidade de leite, data de registro, ID da turma e ID do usuário são obrigatórios para atualização.' });
    }

    try {
        const updated = await doacaoModel.update(id, qtd_leite, data_registro, id_turma, id_usuario);
        if (!updated) return res.status(404).json({ error: 'Doação não encontrada.' });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: 'Erro interno ao atualizar doação' });
    }
};

exports.deleteDoacao = async (req, res) => {
    const { id } = req.params;
    try {
        const deleted = await doacaoModel.delete(id);
        if (!deleted) return res.status(404).json({ error: "Doação não encontrada" });
        res.json({ message: "Doação removida com sucesso" });
    } catch (err) {
        res.status(500).json({ error: "Erro interno ao deletar doação" });
    }
};
