const pool = require('../config/database');

exports.findAll = async () => {
    const text = 'SELECT idd, qtd_leite, data_registro, id_turma, id_usuario FROM doacoes ORDER BY idd';
    const result = await pool.query(text);
    return result.rows;
};

exports.create = async (qtd_leite, data_registro, id_turma, id_usuario) => {
    const text = `INSERT INTO doacoes (qtd_leite, data_registro, id_turma, id_usuario) 
    VALUES ($1, $2, $3, $4) RETURNING *`;
    const values = [qtd_leite, data_registro, id_turma, id_usuario];
    const result = await pool.query(text, values);
    return result.rows[0];
};

exports.update = async (idd, qtd_leite, data_registro, id_turma, id_usuario) => {
    const text = `UPDATE doacoes 
    SET qtd_leite = $1, data_registro = $2, id_turma = $3, id_usuario = $4 
    WHERE idd = $5 RETURNING *`;
    const values = [qtd_leite, data_registro, id_turma, id_usuario, idd];
    const result = await pool.query(text, values);
    return result.rows[0];
};

exports.delete = async (idd) => {
    const text = 'DELETE FROM doacoes WHERE idd = $1 RETURNING *';
    const result = await pool.query(text, [idd]);
    return result.rows[0];
};
