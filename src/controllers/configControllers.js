const configModel = require('../models/configModels');

exports.getConfig = async (req, res) => {
    try {
        const config = await configModel.findAll();
        res.json(config);
    } catch (err) {
        console.error('Erro ao buscar configurações: ', err);
        res.status(500).json({ error: 'Erro interno ao buscar configurações' });
    }
};

exports.createConfig = async (req, res) => {
    const { meta, id_doacoes } = req.body;
    if (!meta || !id_doacoes) {
        return res.status(400).json({ error: "Meta e ID da doação são obrigatórios" });
    }
    try {
        const novaConfig = await configModel.create(meta, id_doacoes);
        res.status(201).json(novaConfig);
    } catch (err) {
        console.error('Erro ao criar configuração', err);
        res.status(500).json({ error: "Erro interno ao criar configuração" });
    }
};

exports.updateConfig = async (req, res) => {
    const { id } = req.params;
    const { meta, id_doacoes } = req.body;
    
    if (!meta || !id_doacoes) {
        return res.status(400).json({ error: 'Meta e ID da doação são obrigatórios para atualização.' });
    }

    try {
        const updated = await configModel.update(id, meta, id_doacoes);
        if (!updated) return res.status(404).json({ error: 'Configuração não encontrada.' });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: 'Erro interno ao atualizar configuração' });
    }
};

exports.deleteConfig = async (req, res) => {
    const { id } = req.params;
    try {
        const deleted = await configModel.delete(id);
        if (!deleted) return res.status(404).json({ error: "Configuração não encontrada" });
        res.json({ message: "Configuração removida com sucesso" });
    } catch (err) {
        res.status(500).json({ error: "Erro interno ao deletar configuração" });
    }
};
