const turmaModel = require('../models/turmasModels');

exports.getTurmas = async (req, res) => {
    try {
        const turmas = await turmaModel.findAll();
        res.json(turmas);
    } catch (err) {
        console.error('Erro ao buscar turmas: ', err);
        res.status(500).json({ error: 'Erro interno ao buscar turmas' });
    }
};

exports.createTurma = async (req, res) => {
    const { nome_curso, identificador_turma, userId } = req.body;
    if (!nome_curso || !identificador_turma || !userId) {
        return res.status(400).json({ error: "Nome do curso, identificador da turma e ID do usuário são obrigatórios" });
    }
    try {
        const novaTurma = await turmaModel.create(nome_curso, identificador_turma, userId);
        res.status(201).json(novaTurma);
    } catch (err) {
        console.error('Erro ao criar turma', err);
        res.status(500).json({ error: "Erro interno ao criar turma" });
    }
};

exports.updateTurma = async (req, res) => {
    const { id } = req.params;
    const { nome_curso, identificador_turma, userId } = req.body;
    
    if (!nome_curso || !identificador_turma || !userId) {
        return res.status(400).json({ error: 'Nome do curso, identificador da turma e ID do usuário são obrigatórios para atualização.' });
    }

    try {
        const updated = await turmaModel.update(id, nome_curso, identificador_turma, userId);
        if (!updated) return res.status(404).json({ error: 'Turma não encontrada.' });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: 'Erro interno ao atualizar turma' });
    }
};

exports.deleteTurma = async (req, res) => {
    const { id } = req.params;
    try {
        const deleted = await turmaModel.delete(id);
        if (!deleted) return res.status(404).json({ error: "Turma não encontrada" });
        res.json({ message: "Turma removida com sucesso" });
    } catch (err) {
        res.status(500).json({ error: "Erro interno ao deletar turma" });
    }
};
