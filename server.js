const express = require('express');
const app = express();

const mahasiswaRoutes = require('./routes/mahasiswa');

app.set('view engine', 'ejs');
app.use(express.static('public')); // ⬅️ INI WAJIB
app.use(express.json());

app.use('/api', mahasiswaRoutes);

app.get('/', (req, res) => {
    res.render('index');
});

app.listen(3000, () => {
    console.log('Server aktif di http://localhost:3000');
});
