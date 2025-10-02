const express = require("express");
const { ProductManager } = require("../managers/ProductManager");

const router = express.Router();

// Configurar la ruta del archivo
ProductManager.path = "./data/products.json";

// GET / - Listar todos los productos
router.get("/", async (req, res) => {
    try {
        const productos = await ProductManager.getProducts();
        res.json(productos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET /:pid - Obtener producto por ID
router.get("/:pid", async (req, res) => {
    try {
        const pid = parseInt(req.params.pid);
        const producto = await ProductManager.getProductById(pid);
        
        if (!producto) {
            return res.status(404).json({ error: `Producto con id ${pid} no encontrado` });
        }
        
        res.json(producto);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST / - Agregar nuevo producto
router.post("/", async (req, res) => {
    try {
        const { title, description, code, price, status, stock, category, thumbnails } = req.body;
        
        const nuevoProducto = await ProductManager.addProduct(
            title, description, code, price, status, stock, category, thumbnails
        );
        
        res.status(201).json(nuevoProducto);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// PUT /:pid - Actualizar producto
router.put("/:pid", async (req, res) => {
    try {
        const pid = parseInt(req.params.pid);
        const camposActualizar = req.body;
        
        const productoActualizado = await ProductManager.updateProduct(pid, camposActualizar);
        res.json(productoActualizado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE /:pid - Eliminar producto
router.delete("/:pid", async (req, res) => {
    try {
        const pid = parseInt(req.params.pid);
        const productoEliminado = await ProductManager.deleteProduct(pid);
        res.json({ message: "Producto eliminado", producto: productoEliminado });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;