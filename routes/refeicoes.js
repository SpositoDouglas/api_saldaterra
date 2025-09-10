const express = require('express');
const router = express.Router();
const pool = require("../db");


router.get("/", async (req, res) => {
    try {
        const { categoria, proteina } = req.query;

        let query = "SELECT * FROM refeicoes WHERE 1=1";
        let values = [];

        if (categoria) {
            values.push(categoria);
            query += ` AND categoria = $${values.length}`;
        }
        if (proteina) {
            values.push(proteina);
            query += ` AND proteina = $${values.length}`;
        }

        const result = await pool.query(query, values);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/:id", async (req, res) => {
    try{
        const result = await pool.query(
            "SELECT * FROM refeicoes WHERE id = $1",
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Refeição não encontrada"});
        }
        res.json(result.rows[0]);
    } catch(err) {
        res.status(500).send(err.message);
    }
});

module.exports = router;