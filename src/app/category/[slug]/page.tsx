import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import CategoryFilter from "@/components/CategoryFilter";
import { getProductsByCategory, getAllCategories } from "@/data/mockData";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const categories = getAllCategories();
  const category = categories.find(cat => cat.slug === slug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: `${category.name} | StoreShop`,
    description: `Browse our ${category.name.toLowerCase()} collection`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const categories = getAllCategories();
  const category = categories.find(cat => cat.slug === slug);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(category.slug);

  return (
    <div className="lg:grid lg:grid-cols-4 lg:gap-8">
      {/* Sidebar */}
      <div className="hidden lg:block">
        <CategoryFilter />
      </div>

      {/* Main Content */}
      <div className="lg:col-span-3">
        {/* Mobile Category Filter */}
        <div className="lg:hidden mb-6">
          <CategoryFilter />
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {category.name}
          </h1>
          <p className="text-gray-600">
            {products.length} {products.length === 1 ? "product" : "products"}{" "}
            in this category
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 text-6xl mb-4">📦</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No products in this category
            </h3>
            <p className="text-gray-600">Check back later for new arrivals.</p>
          </div>
        )}
      </div>
    </div>
  );
}
