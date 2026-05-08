const pool = require('../config/database');

exports.findAll = async () => {
    const text = 'SELECT idt, nome_curso, identificador_turma, userId FROM turmas ORDER BY idt';
    const result = await pool.query(text);
    return result.rows;
};

exports.create = async (nome_curso, identificador_turma, userId) => {
    const text = `INSERT INTO turmas (nome_curso, identificador_turma, userId) 
    VALUES ($1, $2, $3) RETURNING *`;
    const values = [nome_curso, identificador_turma, userId];
    const result = await pool.query(text, values);
    return result.rows[0];
};

exports.update = async (idt, nome_curso, identificador_turma, userId) => {
    const text = `UPDATE turmas 
    SET nome_curso = $1, identificador_turma = $2, userId = $3 
    WHERE idt = $4 RETURNING *`;
    const values = [nome_curso, identificador_turma, userId, idt];
    const result = await pool.query(text, values);
    return result.rows[0];
};

exports.delete = async (idt) => {
    const text = 'DELETE FROM turmas WHERE idt = $1 RETURNING *';
    const result = await pool.query(text, [idt]);
    return result.rows[0];
};
