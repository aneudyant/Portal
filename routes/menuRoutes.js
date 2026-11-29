const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const resultado = await pool.query(
            'SELECT id, titulo, ruta, padre_id, orden FROM menu_opciones ORDER BY orden ASC, id ASC'
        );

        const filas = resultado.rows;

        const menuPrincipal = filas
            .filter(item => item.padre_id === null)
            .map(padre => ({
                ...padre,
                submenus: filas.filter(hijo => hijo.padre_id === padre.id)
            }));

        res.json(menuPrincipal);
    } catch (error) {
        console.error('Error al cargar menú dinámico:', error);
        res.status(500).json({ mensaje: 'Error al obtener el menú' });
    }
});

module.exports = router;