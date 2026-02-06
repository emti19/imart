import { notFound } from "next/navigation";
import { getProductById, getAllProducts } from "@/data/mockData";
import ProductPageContent from "@/components/ProductPageContent";

interface ProductPageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  const products = getAllProducts();
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.name} | StoreShop`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductPageContent product={product} />;
}
