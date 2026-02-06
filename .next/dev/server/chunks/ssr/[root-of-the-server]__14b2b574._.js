module.exports = [
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/data/mockData.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "categories",
    ()=>categories,
    "getAllCategories",
    ()=>getAllCategories,
    "getAllProducts",
    ()=>getAllProducts,
    "getProductById",
    ()=>getProductById,
    "getProductsByCategory",
    ()=>getProductsByCategory,
    "products",
    ()=>products
]);
const categories = [
    {
        id: "1",
        name: "Electronics",
        slug: "electronics"
    },
    {
        id: "2",
        name: "Clothing",
        slug: "clothing"
    },
    {
        id: "3",
        name: "Home & Garden",
        slug: "home-garden"
    },
    {
        id: "4",
        name: "Sports",
        slug: "sports"
    }
];
const products = [
    {
        id: "1",
        name: "Wireless Headphones",
        price: 99.99,
        description: "Premium wireless headphones with noise cancellation and 24-hour battery life.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        category: "electronics",
        inStock: true,
        stockQuantity: 15
    },
    {
        id: "2",
        name: "Running Shoes",
        price: 129.99,
        description: "Lightweight running shoes with superior comfort and durability.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        category: "sports",
        inStock: true,
        stockQuantity: 23
    },
    {
        id: "3",
        name: "Cotton T-Shirt",
        price: 24.99,
        description: "Comfortable 100% cotton t-shirt in various colors.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
        category: "clothing",
        inStock: true,
        stockQuantity: 50
    },
    {
        id: "4",
        name: "Smart Watch",
        price: 299.99,
        description: "Advanced smartwatch with fitness tracking and heart rate monitor.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
        category: "electronics",
        inStock: false,
        stockQuantity: 0
    },
    {
        id: "5",
        name: "Garden Planter",
        price: 45.99,
        description: "Decorative ceramic planter perfect for indoor plants.",
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop",
        category: "home-garden",
        inStock: true,
        stockQuantity: 8
    },
    {
        id: "6",
        name: "Yoga Mat",
        price: 34.99,
        description: "Non-slip yoga mat with extra cushioning for comfort.",
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop",
        category: "sports",
        inStock: true,
        stockQuantity: 12
    },
    {
        id: "7",
        name: "Olive Oil Premium",
        price: 18.99,
        description: "Extra virgin olive oil, cold-pressed for the finest taste and quality.",
        image: "/assets/olive.jpg",
        category: "home-garden",
        inStock: true,
        stockQuantity: 25
    },
    {
        id: "8",
        name: "Nautela Chocolate Spread",
        price: 12.49,
        description: "Delicious chocolate hazelnut spread perfect for breakfast and snacks.",
        image: "/assets/nautela.jpg",
        category: "home-garden",
        inStock: true,
        stockQuantity: 40
    },
    {
        id: "9",
        name: "Organic Olive Oil",
        price: 22.99,
        description: "Certified organic extra virgin olive oil from Mediterranean olives.",
        image: "/assets/olive.jpg",
        category: "home-garden",
        inStock: true,
        stockQuantity: 18
    },
    {
        id: "10",
        name: "Nautela Dark Chocolate",
        price: 14.99,
        description: "Rich dark chocolate hazelnut spread with 70% cocoa content.",
        image: "/assets/nautela.jpg",
        category: "home-garden",
        inStock: true,
        stockQuantity: 30
    },
    {
        id: "11",
        name: "Premium Olive Oil Gift Set",
        price: 35.99,
        description: "Gift set featuring premium olive oils from different regions.",
        image: "/assets/olive.jpg",
        category: "home-garden",
        inStock: true,
        stockQuantity: 12
    },
    {
        id: "12",
        name: "Nautela Family Pack",
        price: 19.99,
        description: "Large family-size chocolate hazelnut spread for everyday enjoyment.",
        image: "/assets/nautela.jpg",
        category: "home-garden",
        inStock: true,
        stockQuantity: 22
    },
    {
        id: "13",
        name: "Cold-Pressed Olive Oil",
        price: 16.49,
        description: "Traditional cold-pressed olive oil with authentic Mediterranean flavor.",
        image: "/assets/olive.jpg",
        category: "home-garden",
        inStock: false,
        stockQuantity: 0
    },
    {
        id: "14",
        name: "Nautela Mini Jars",
        price: 8.99,
        description: "Perfect portion-sized mini jars of chocolate hazelnut spread.",
        image: "/assets/nautela.jpg",
        category: "home-garden",
        inStock: true,
        stockQuantity: 35
    }
];
const getProductById = (id)=>{
    return products.find((product)=>product.id === id);
};
const getProductsByCategory = (category)=>{
    return products.filter((product)=>product.category === category);
};
const getAllProducts = ()=>{
    return products;
};
const getAllCategories = ()=>{
    return categories;
};
}),
"[project]/src/components/CategoryFilter.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CategoryFilter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mockData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/mockData.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function CategoryFilter() {
    const categories = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mockData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAllCategories"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white p-6 rounded-lg shadow-sm border border-gray-200",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-lg font-semibold text-gray-900 mb-4",
                children: "Categories"
            }, void 0, false, {
                fileName: "[project]/src/components/CategoryFilter.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: `block px-3 py-2 rounded-md text-sm font-medium transition-colors ${pathname === "/" ? "bg-blue-100 text-blue-600" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`,
                        children: "All Products"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CategoryFilter.tsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this),
                    categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: `/category/${category.slug}`,
                            className: `block px-3 py-2 rounded-md text-sm font-medium transition-colors ${pathname === `/category/${category.slug}` ? "bg-blue-100 text-blue-600" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`,
                            children: category.name
                        }, category.id, false, {
                            fileName: "[project]/src/components/CategoryFilter.tsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/CategoryFilter.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/CategoryFilter.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__14b2b574._.js.map