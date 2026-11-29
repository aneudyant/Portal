const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const resultado = await pool.query(
            'SELECT * FROM registros_formulario ORDER BY id DESC'
        );
        res.json(resultado.rows);
    } catch (error) {
        console.error('Error al consultar registros:', error);
        res.status(500).json({ mensaje: 'Error al obtener los registros' });
    }
});

router.post('/', async (req, res) => {
    const { nombres, apellidos, cedula, correo, telefono, carrera, observaciones } = req.body;

    if (!nombres || !apellidos || !cedula || !correo || !telefono || !carrera) {
        return res.status(400).json({ mensaje: 'Todos los campos obligatorios deben completarse' });
    }

    try {
        const resultado = await pool.query(
            `INSERT INTO registros_formulario 
            (nombres, apellidos, cedula, correo, telefono, carrera, observaciones) 
            VALUES ($1, $2, $3, $4, $5, $6, $7) 
            RETURNING *`,
            [nombres, apellidos, cedula, correo, telefono, carrera, observaciones || '']
        );

        res.status(201).json({
            mensaje: 'Registro guardado correctamente en la base de datos',
            registro: resultado.rows[0]
        });
    } catch (error) {
        console.error('Error al guardar registro:', error);
        res.status(500).json({ mensaje: 'Error al guardar en la base de datos' });
    }
});

module.exports = router;