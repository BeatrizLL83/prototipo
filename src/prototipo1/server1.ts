// Importamos express
import express from "express";
// Importamos los tipos por separado para evitar conflictos de sintaxis en el motor de Node
import type { Request, Response } from "express";

// Importamos los datos iniciales del fichero mock.
import { initialProducts } from "./products-mock.ts";

//DEFINICIÓN DE LA ENTIDAD PRODUCTO, Estructura de datos//

export interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

const app = express();

//MIDDLEWARE JSON:; Servidor pueda parsear el body//

app.use(express.json());

/**
 * GET /products:
 * Retorna todos los productos. Demuestra el uso de códigos de estado HTTP (200 OK).
 */
app.get("/products", (req: Request, res: Response) => {
    res.status(200).json(products);
});

//GET /products/:id:; Busca un producto por ID//

app.get("/products/:id", (req: Request, res: Response) => {
    const { id } = req.params;
    const product = products.find((p) => p.id === id);

    if (!product) {
        return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.status(200).json(product);
});

//POST /products:; Crear un producto//

app.post("/products", (req: Request, res: Response) => {
    const { name, price, stock, is_active } = req.body;

    const newProduct: Product = {
        id: Date.now().toString(), // Generación de ID único simple
        name,
        price,
        stock,
        is_active: is_active ?? true,
        created_at: new Date(),
        updated_at: new Date(),
    };

    products.push(newProduct);
    res.status(201).json(newProduct); // 201 significa "Recurso creado"
});

//PATCH /products/:id:; Actualización parcial/

app.patch("/products/:id", (req: Request, res: Response) => {
    const { id } = req.params;
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) return res.status(404).json({ message: "No encontrado" });

    products[index] = {
        ...products[index],
        ...req.body,
        updated_at: new Date(),
    };

    res.status(200).json(products[index]);
});

// DELETE /products/:id:; Eliminación por ID//

app.delete("/products/:id", (req: Request, res: Response) => {
    const { id } = req.params;
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) return res.status(404).json({ message: "No encontrado" });

    products.splice(index, 1);
    res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor moderno corriendo en http://localhost:${PORT}`);
});
