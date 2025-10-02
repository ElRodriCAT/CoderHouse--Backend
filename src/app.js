const express = require("express");
const productsRouter = require("./routes/products");
const cartsRouter = require("./routes/carts");

const PORT = 8080;

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

// Ruta raíz
app.get("/", (req, res) => {
    res.send("Servidor de E-commerce - API funcionando correctamente");
});

// Iniciar servidor
const server = app.listen(PORT, () => {
    console.log(`Servidor escuchando en puerto ${PORT}`);
});

module.exports = app;