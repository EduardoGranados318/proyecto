const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');

// Crear servidor
const app = express();

// Middleware para formularios
app.use(bodyParser.urlencoded({ extended: false }));

// ---  HABILITAR ARCHIVOS ESTÁTICOS (CSS, JS, imágenes) ---
app.use(express.static(path.join(__dirname, 'public')));

// Motor de plantillas
app.set('view engine', 'ejs');

// Configuración de la DB
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'node_crud',
    port: '3308'
});

// Validación de DB
db.connect(err => {
    if (err) {
        console.error(' Error de conexión', err);
    } else {
        console.log(' Conexión exitosa a la DB');
    }
});

// --------------------- RUTAS ---------------------

//  Mostrar lista de usuarios
app.get('/', (req, res) => {
    const consulta = 'SELECT * FROM users';
    db.query(consulta, (err, results) => {
        if (err) {
            console.error(' Error en la consulta', err);
            res.send('No se pueden recuperar datos');
        } else {
            res.render('index', { users: results });
        }
    });
});

//  Agregar usuario
app.post('/add', (req, res) => {
    const { name, email } = req.body;

    const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
    db.query(sql, [name, email], err => {
        if (err) {
            console.error(' Error al insertar', err);
            res.send('No se pudo agregar el usuario');
        } else {
            res.redirect('/');
        }
    });
});

//  Formulario para editar usuario
app.get('/edit/:id', (req, res) => {
    const id = req.params.id;

    const sql = 'SELECT * FROM users WHERE id = ?';
    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error(' Error al cargar usuario', err);
            res.send('No se pudo cargar el usuario');
        } else {
            res.render('edit', { user: results[0] });
        }
    });
});

//  Actualizar usuario
app.post('/update/:id', (req, res) => {
    const id = req.params.id;
    const { name, email } = req.body;

    const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
    db.query(sql, [name, email, id], err => {
        if (err) {
            console.error(' Error al actualizar', err);
            res.send('No se pudo actualizar');
        } else {
            res.redirect('/');
        }
    });
});

//  Eliminar usuario
app.get('/delete/:id', (req, res) => {
    const id = req.params.id;

    const sql = 'DELETE FROM users WHERE id = ?';
    db.query(sql, [id], err => {
        if (err) {
            console.error(' Error al eliminar', err);
            res.send('No se pudo eliminar');
        } else {
            res.redirect('/');
        }
    });
});

// Servidor
const port = 3009;
app.listen(port, () => {
    console.log(` Server en http://127.0.0.1:${port}`);
});
