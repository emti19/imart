import ProductCard from "@/components/ProductCard";
import CategoryFilter from "@/components/CategoryFilter";
import { getAllProducts } from "@/data/mockData";

export default function HomePage() {
  const products = getAllProducts();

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
            All Products
          </h1>
          <p className="text-gray-600">
            Discover our curated collection of quality products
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
              No products found
            </h3>
            <p className="text-gray-600">Check back later for new arrivals.</p>
          </div>
        )}
      </div>
    </div>
  );
}
