
export interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
    is_active: boolean;
    created_at: Date;
    updated_at: Date;
}

//array de objetos
export const products: Product[] = [
    {
        id: "1",
        name: "Ejemplo Moderno",
        price: 99.99,
        stock: 5,
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
    }
];
