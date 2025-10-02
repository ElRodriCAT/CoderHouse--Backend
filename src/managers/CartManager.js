const fs = require("fs");

class CartManager {
    static path = "./data/carts.json";

    static async createCart() {
        let carritos = await this.getCarts();
        
        let id = 1;
        if (carritos.length > 0) {
            id = Math.max(...carritos.map(c => c.id)) + 1;
        }

        let nuevoCarrito = {
            id,
            products: []
        };

        carritos.push(nuevoCarrito);
        await fs.promises.writeFile(this.path, JSON.stringify(carritos, null, 5));

        return nuevoCarrito;
    }

    static async getCarts() {
        if (fs.existsSync(this.path)) {
            let carritos = JSON.parse(await fs.promises.readFile(this.path, "utf-8"));
            return carritos;
        } else {
            return [];
        }
    }

    static async getCartById(id) {
        let carritos = await this.getCarts();
        let carrito = carritos.find(c => c.id === id);
        return carrito;
    }

    static async addProductToCart(cartId, productId) {
        let carritos = await this.getCarts();
        let carritoIndex = carritos.findIndex(c => c.id === cartId);
        
        if (carritoIndex === -1) {
            throw new Error(`No existe carrito con id ${cartId}`);
        }

        let carrito = carritos[carritoIndex];
        let productoEnCarrito = carrito.products.find(p => p.product === productId);

        if (productoEnCarrito) {
            // Si el producto ya existe, incrementar quantity
            productoEnCarrito.quantity += 1;
        } else {
            // Si no existe, agregarlo con quantity 1
            carrito.products.push({
                product: productId,
                quantity: 1
            });
        }

        await fs.promises.writeFile(this.path, JSON.stringify(carritos, null, 5));
        return carrito;
    }
}

module.exports = { CartManager };