const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.post('/login', async (req, res) => {
    const { usuario, password } = req.body;

    try {
        const resultado = await pool.query(
            'SELECT id, usuario, nombre_completo FROM usuarios WHERE usuario = $1 AND password = $2',
            [usuario, password]
        );

        if (resultado.rows.length === 0) {
            return res.status(401).json({ mensaje: 'Usuario o contraseña incorrectos' });
        }

        req.session.usuario = resultado.rows[0];
        res.json({ mensaje: 'Login exitoso', usuario: req.session.usuario });
    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({ mensaje: 'Error interno del servidor' });
    }
});

router.get('/usuario', (req, res) => {
    if (!req.session.usuario) {
        return res.status(401).json({ mensaje: 'No autenticado' });
    }
    res.json(req.session.usuario);
});

router.post('/logout', (req, res) => {
    req.session.destroy(() => {
        res.json({ mensaje: 'Sesión cerrada' });
    });
});

module.exports = router;