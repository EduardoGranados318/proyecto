const express = require("express");
const router = express.Router();
const db = require("../db/connection");

// 📌 Mostrar lista de usuarios
router.get("/", (req, res) => {
    const sql = "SELECT * FROM users";

    db.query(sql, (err, results) => {
        if (err) throw err;

        res.render("users", { users: results });
    });
});


// 📌 Agregar usuario
router.post("/add", (req, res) => {
    const { name, email } = req.body;

    const sql = "INSERT INTO users (name, email) VALUES (?, ?)";

    db.query(sql, [name, email], (err) => {
        if (err) throw err;
        res.redirect("/");
    });
});


// 📌 Editar usuario (formulario)
router.get("/edit/:id", (req, res) => {
    const id = req.params.id;

    const sql = "SELECT * FROM users WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) throw err;

        res.render("edit", { user: result[0] });
    });
});


// 📌 Guardar edición
router.post("/update/:id", (req, res) => {
    const id = req.params.id;
    const { name, email } = req.body;

    const sql = "UPDATE users SET name=?, email=? WHERE id=?";

    db.query(sql, [name, email, id], (err) => {
        if (err) throw err;

        res.redirect("/");
    });
});


// 📌 Eliminar usuario
router.get("/delete/:id", (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM users WHERE id=?";

    db.query(sql, [id], (err) => {
        if (err) throw err;

        res.redirect("/");
    });
});

module.exports = router;
