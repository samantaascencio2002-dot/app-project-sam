"use client";

import React, { SyntheticEvent } from "react";
import { saveProduct } from "@/services/products-service";// Ajusta la ruta de importación según donde tengas tu service

interface Props {
    product?: any;
}

export function ProductForm({ product }: Props) {
    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const productData = Object.fromEntries(formData);

        console.log('Datos:', productData);

        // Enviar productData al backend a través de la función de servicio
        saveProduct(productData as any)
            .then((result) => {
                console.log(result);

                if (result) {
                    // Preferible usar TOAST
                    alert("Producto guardado");
                    // Redireccionar a /products
                }
            })
            .catch((error) => {
                console.log(error);
                alert(`Error al guardar producto: ${error.message}`);
            });
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4 max-w-md mx-auto">
            <h2 className="text-xl font-bold">Registrar Producto</h2>
            
            <div className="flex flex-col gap-1">
                <label htmlFor="name">Nombre del producto:</label>
                <input 
                    type="text" 
                    name="name" 
                    id="name" 
                    required 
                    className="border p-2 rounded"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="price">Precio:</label>
                <input 
                    type="number" 
                    name="price" 
                    id="price" 
                    step="0.01" 
                    required 
                    className="border p-2 rounded"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="description">Descripción:</label>
                <textarea 
                    name="description" 
                    id="description" 
                    className="border p-2 rounded"
                />
            </div>

            <button 
                type="submit" 
                className="bg-blue-600 text-white p-2 rounded font-semibold hover:bg-blue-700"
            >
                Guardar Producto
            </button>
        </form>
    );
}