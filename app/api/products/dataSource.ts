import { createClient } from "@/utils/supabase/server";
import { Product } from "./data";

export async function getAllProducts(query?: string | null): Promise<Product[]> {
    const supabase = await createClient();

    let request = supabase.from("Products").select("*");

    if (query) {
        request = request.or(
            `name.ilike.%${query}%,brand.ilike.%${query}%`
        );
    }

    const { data, error } = await request.order("id", {
        ascending: true,
    });

    if (error) {
        console.error("Error al obtener productos:", error.message);
        throw new Error(error.message);
    }

    return data as Product[];
}

export async function getProductByid(id: number): Promise<Product | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("Products")
        .select("*")
        .eq("id", id)
        .maybeSingle();

    if (error) {
        console.error("Error al obtener producto:", error.message);
        throw new Error(error.message);
    }

    return data as Product | null;
}

export async function createProduct(
    productData: Omit<Product, "id">
): Promise<Product> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("Products")
        .insert([productData])
        .select()
        .single();

    if (error) {
        console.error("Error al crear producto:", error.message);
        throw new Error(error.message);
    }

    return data as Product;
}

export async function updateProduct(
    id: number,
    productData: Partial<Product>
): Promise<Product> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("Products")
        .update(productData)
        .eq("id", id)
        .select()
        .single();

    if (error) {
        console.error("Error al actualizar producto:", error.message);
        throw new Error(error.message);
    }

    return data as Product;
}

export async function deleteProduct(id: number): Promise<boolean> {
    const supabase = await createClient();

    const { error } = await supabase
        .from("Products")
        .delete()
        .eq("id", id);

    if (error) {
        console.error("Error al eliminar producto:", error.message);
        throw new Error(error.message);
    }

    return true;
}
