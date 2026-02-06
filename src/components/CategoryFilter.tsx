"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getAllCategories } from "@/data/mockData";

export default function CategoryFilter() {
  const categories = getAllCategories();
  const pathname = usePathname();

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Categoriess</h3>
      <div className="space-y-2">
        <Link
          href="/"
          className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            pathname === "/"
              ? "bg-blue-100 text-blue-600"
              : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
          }`}
        >
          All Products
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/category/${category.slug}`}
            className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              pathname === `/category/${category.slug}`
                ? "bg-blue-100 text-blue-600"
                : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
            }`}
          >
            {category.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
