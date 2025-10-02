const express = require("express");
const { CartManager } = require("../managers/CartManager");

const router = express.Router();

// Configurar la ruta del archivo
CartManager.path = "./data/carts.json";

// POST / - Crear nuevo carrito
router.post("/", async (req, res) => {
    try {
        const nuevoCarrito = await CartManager.createCart();
        res.status(201).json(nuevoCarrito);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /:cid - Listar productos del carrito
router.get("/:cid", async (req, res) => {
    try {
        const cid = parseInt(req.params.cid);
        const carrito = await CartManager.getCartById(cid);
        
        if (!carrito) {
            return res.status(404).json({ error: `Carrito con id ${cid} no encontrado` });
        }
        
        res.json(carrito.products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /:cid/product/:pid - Agregar producto al carrito
router.post("/:cid/product/:pid", async (req, res) => {
    try {
        const cid = parseInt(req.params.cid);
        const pid = parseInt(req.params.pid);
        
        const carritoActualizado = await CartManager.addProductToCart(cid, pid);
        res.json(carritoActualizado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;