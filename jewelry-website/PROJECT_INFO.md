# LuxeJewels - Jewelry Website

A beautiful, modern jewelry e-commerce website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI**: Clean, elegant design with luxury aesthetic
- **Multiple Pages**:
  - Home page with hero section and featured collections
  - Collections page with category filtering
  - Individual product detail pages
  - About page with company story
  - Contact page with form
- **Component-Based Architecture**: Reusable React components
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Static Site Generation**: Pre-rendered pages for optimal performance

## Project Structure

```
jewelry-website/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── collections/
│   │   └── page.tsx          # Collections/shop page
│   ├── contact/
│   │   └── page.tsx          # Contact page
│   ├── product/
│   │   └── [id]/
│   │       └── page.tsx      # Dynamic product detail page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout with header/footer
│   └── page.tsx              # Home page
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Footer component
│   ├── Hero.tsx              # Hero section
│   └── ProductCard.tsx       # Product card component
├── lib/
│   └── products.ts           # Product data and utilities
└── public/                   # Static assets

```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
   ```bash
   cd jewelry-website
   ```

2. Install dependencies (already done):
   ```bash
   npm install
   ```

### Development

To run the development server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

To create a production build:

```bash
npm run build
```

### Start Production Server

To run the production build:

```bash
npm start
```

## Pages

### Home Page (`/`)
- Hero section with call-to-action buttons
- Featured collections showcase
- Category browsing section
- Why choose us section

### Collections Page (`/collections`)
- Grid display of all products
- Category filtering (All, Rings, Necklaces, Earrings, Bracelets)
- Responsive product cards

### Product Detail Page (`/product/[id]`)
- Large product image
- Detailed product information
- Price and description
- Features and benefits
- Add to cart functionality
- Additional information (materials, care, shipping)

### About Page (`/about`)
- Company story and history
- Core values
- Craftsmanship details

### Contact Page (`/contact`)
- Contact information
- Contact form
- Business hours

## Customization

### Adding Products

Edit `lib/products.ts` to add, remove, or modify products:

```typescript
{
  id: "13",
  name: "Your Product Name",
  price: 1999,
  category: "Rings", // or "Necklaces", "Earrings", "Bracelets"
  description: "Product description here",
  image: "#color1, #color2", // Gradient colors
  featured: true, // Show on home page
}
```

### Styling

- Global styles: `app/globals.css`
- Tailwind configuration: Uses inline theme in `globals.css`
- Component styles: Tailwind utility classes in component files

### Fonts

The project uses Google Fonts:
- **Playfair Display**: For headings (elegant serif)
- **Inter**: For body text (modern sans-serif)

## Technologies Used

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React**: UI library
- **Google Fonts**: Typography (Playfair Display, Inter)

## Design Features

- Elegant color scheme with amber/gold accents
- Clean typography hierarchy
- Smooth transitions and hover effects
- Responsive grid layouts
- Mobile-first approach
- Accessible design patterns

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a demo project created for educational purposes.

## Notes

- Product images use gradient placeholders with emoji icons
- Contact form shows an alert on submission (no backend integration)
- Shopping cart functionality is UI-only (no backend)
- All product data is stored in `lib/products.ts`

---

Built with ❤️ using Next.js and Tailwind CSS
