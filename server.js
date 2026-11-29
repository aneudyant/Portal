const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const menuRoutes = require('./routes/menuRoutes');
const formularioRoutes = require('./routes/formularioRoutes');
const chatRoutes = require('./routes/chatRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || 'clave_secreta_portal_2026',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 2 }
}));

app.use('/api/auth', authRoutes);

app.use((req, res, next) => {
    const rutasPublicas = ['/login.html', '/css/styles.css', '/js/login.js'];
    if (rutasPublicas.includes(req.path)) {
        return next();
    }

    if (!req.session.usuario) {
        if (req.path.startsWith('/api/')) {
            return res.status(401).json({ mensaje: 'No autorizado' });
        }
        return res.redirect('/login.html');
    }

    next();
});

app.use('/api/menu', menuRoutes);
app.use('/api/formulario', formularioRoutes);
app.use('/api/chat', chatRoutes);

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});