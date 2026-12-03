const express = require('express');

const app = express();
const PORT = 3000;

const libros = [
    { id: 1, titulo: "El Señor de los Anillos", stock: 5 },
    { id: 2, titulo: "Clean Code", stock: 2 },
    { id: 3, titulo: "1984", stock: 0 }
];

app.get('/api/libros/:id', (req, res) => {
    const idBuscado = parseInt(req.params.id);
    const libro = libros.find(l => l.id === idBuscado);

    if (libro && libro.stock > 0) {
        res.status(200).json(libro);
    } else {
        res.status(404).json({ mensaje: "Libro no encontrado o sin stock disponible" });
    }
});

app.listen(PORT, () => {
    console.log(`Microservicio de Catálogo escuchando en el puerto ${PORT}`);
});