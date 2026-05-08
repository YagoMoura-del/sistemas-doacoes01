const pool = require('../config/database');

exports.findAll = async () => {
    const text = 'SELECT idc, meta, id_doacoes FROM config ORDER BY idc';
    const result = await pool.query(text);
    return result.rows;
};

exports.create = async (meta, id_doacoes) => {
    const text = `INSERT INTO config (meta, id_doacoes) 
    VALUES ($1, $2) RETURNING *`;
    const values = [meta, id_doacoes];
    const result = await pool.query(text, values);
    return result.rows[0];
};


exports.update = async (idc, meta, id_doacoes) => {
    const text = `UPDATE config 
    SET meta = $1, id_doacoes = $2 
    WHERE idc = $3 RETURNING *`;
    const values = [meta, id_doacoes, idc];
    const result = await pool.query(text, values);
    return result.rows[0];
};

exports.delete = async (idc) => {
    const text = 'DELETE FROM config WHERE idc = $1 RETURNING *';
    const result = await pool.query(text, [idc]);
    return result.rows[0];
};
