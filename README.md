# StoreShop - Modern E-commerce Website

A clean, mobile-responsive e-commerce website built with Next.js and Tailwind CSS. Designed with a CMS-ready architecture for easy future integration.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14+ with App Router, TypeScript, and Tailwind CSS
- **Responsive Design**: Mobile-first approach with clean, minimal aesthetic
- **E-commerce Ready**: Product listings, categories, and detailed product pages
- **Performance Optimized**: Static generation with automatic image optimization
- **CMS Ready**: Clean data layer separation for easy database/CMS integration

## 📱 Pages

- **Home**: Product grid with responsive layout and hover effects
- **Categories**: Filter products by category with dynamic routing
- **Product Details**: Full product information with stock status and add-to-cart UI

## 🛠 Technical Features

- **Reusable Components**: ProductCard, CategoryFilter, Navbar
- **Type Safety**: Full TypeScript implementation
- **Clean Architecture**: Separated data layer with mock data
- **SEO Optimized**: Static generation with metadata
- **Accessibility**: Semantic HTML and ARIA labels

## 🎨 Design System

- **Color Palette**: Neutral grays with blue accent color
- **Typography**: Clean, readable font hierarchy
- **Interactions**: Subtle hover effects and smooth transitions
- **Layout**: Consistent spacing and modern grid system

## 🚦 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd kmart
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── category/[slug]/    # Dynamic category pages
│   ├── product/[id]/       # Dynamic product pages
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   ├── not-found.tsx       # 404 page
│   └── page.tsx           # Homepage
├── components/            # Reusable UI components
│   ├── CategoryFilter.tsx # Category navigation
│   ├── Navbar.tsx        # Main navigation
│   └── ProductCard.tsx   # Product display card
├── data/                 # Data layer (CMS-ready)
│   └── mockData.ts       # Mock product data
└── types/               # TypeScript type definitions
    └── product.ts       # Product and category types
```

## 🗄 Data Structure

The project uses a clean data layer that can easily be replaced with a CMS or database:

### Product Interface

```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  inStock: boolean;
  stockQuantity: number;
}
```

### Category Interface

```typescript
interface Category {
  id: string;
  name: string;
  slug: string;
}
```

## 🔧 Customization

### Adding New Products

Edit `src/data/mockData.ts` to add new products or categories.

### Changing Colors

Update Tailwind classes in components or modify the theme in `tailwind.config.ts`.

### Adding New Pages

Create new pages in the `src/app` directory following Next.js App Router conventions.

## 🚀 Deployment

This project is ready for deployment on Vercel, Netlify, or any platform supporting Node.js:

1. **Build the project**

   ```bash
   npm run build
   ```

2. **Deploy to your preferred platform**

## 🔮 Future Enhancements

The project is designed to easily accommodate:

- Database integration (PostgreSQL, MongoDB, etc.)
- CMS integration (Strapi, Sanity, Contentful)
- User authentication
- Shopping cart functionality
- Payment processing
- Admin dashboard
- Product search and filtering
- User reviews and ratings

## 📋 Component Documentation

### ProductCard

Displays product information with hover effects and stock status.

### CategoryFilter

Sidebar navigation for filtering products by category.

### Navbar

Main site navigation with responsive mobile menu.

## 🎯 Performance Features

- **Static Generation**: All pages pre-built for optimal performance
- **Image Optimization**: Automatic Next.js image optimization
- **Code Splitting**: Automatic route-based code splitting
- **CSS Optimization**: Tailwind CSS purging for minimal bundle size

## 📜 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

---

Built with ❤️ using Next.js and Tailwind CSS
