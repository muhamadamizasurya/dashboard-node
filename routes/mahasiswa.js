const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/statistik', (req, res) => {
    const sql = `
        SELECT 
            prodi.nama_prodi,
            statistik_mahasiswa.tahun,
            statistik_mahasiswa.mahasiswa_aktif,
            statistik_mahasiswa.lulusan
        FROM statistik_mahasiswa
        JOIN prodi ON statistik_mahasiswa.prodi_id = prodi.id
    `;

    db.query(sql, (err, results) => {
        if (err) {
            res.status(500).json(err);
            return;
        }
        res.json(results);
    });
});

module.exports = router;
