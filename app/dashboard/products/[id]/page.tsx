
import { ProductForm } from "../components/ProductForm";
import { getProductByid } from "@/app/api/products/dataSource";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({
  params,
}: PageProps) {

  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (user?.id !== "999bc8ba-8a7e-43ef-8a11-12394a4cd3b6") {
    redirect("/login");
  }

  const { id } = await params;
  const productId = Number(id);

  if (!Number.isSafeInteger(productId) || productId <= 0) {
    notFound();
  }

  const product = await getProductByid(productId);

  if (!product) {
    notFound();
  }

  return <ProductForm product={product} />;
}

