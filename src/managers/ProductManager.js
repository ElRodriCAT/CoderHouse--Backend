const fs = require("fs");

class ProductManager {
    static path = "./data/products.json";

    static async addProduct(title, description, code, price, status, stock, category, thumbnails = []) {
        // Validaciones
        if (!title || !description || !code || !price || status === undefined || !stock || !category) {
            throw new Error("Todos los campos son requeridos: title, description, code, price, status, stock, category");
        }

        let productos = await this.getProducts();
        let existe = productos.find(p => p.code.toLowerCase() === code.toLowerCase());
        if (existe) {
            throw new Error(`Ya existe un producto con code ${code}: ${existe.title}`);
        }

        let id = 1;
        if (productos.length > 0) {
            id = Math.max(...productos.map(p => p.id)) + 1;
        }

        let nuevoProducto = {
            id,
            title,
            description,
            code,
            price,
            status,
            stock,
            category,
            thumbnails
        };

        productos.push(nuevoProducto);
        await fs.promises.writeFile(this.path, JSON.stringify(productos, null, 5));

        return nuevoProducto;
    }

    static async getProducts() {
        if (fs.existsSync(this.path)) {
            let productos = JSON.parse(await fs.promises.readFile(this.path, "utf-8"));
            return productos;
        } else {
            return [];
        }
    }

    static async getProductById(id) {
        let productos = await this.getProducts();
        let producto = productos.find(p => p.id === id);
        return producto;
    }

    static async updateProduct(id, camposActualizar) {
        let productos = await this.getProducts();
        let indice = productos.findIndex(p => p.id === id);
        
        if (indice === -1) {
            throw new Error(`No existe producto con id ${id}`);
        }

        // No permitir actualizar el id
        if (camposActualizar.id) {
            delete camposActualizar.id;
        }

        productos[indice] = { ...productos[indice], ...camposActualizar };
        await fs.promises.writeFile(this.path, JSON.stringify(productos, null, 5));

        return productos[indice];
    }

    static async deleteProduct(id) {
        let productos = await this.getProducts();
        let indice = productos.findIndex(p => p.id === id);
        
        if (indice === -1) {
            throw new Error(`No existe producto con id ${id}`);
        }

        let productoEliminado = productos.splice(indice, 1)[0];
        await fs.promises.writeFile(this.path, JSON.stringify(productos, null, 5));

        return productoEliminado;
    }
}

module.exports = { ProductManager };