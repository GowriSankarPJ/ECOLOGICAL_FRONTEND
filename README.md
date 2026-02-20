# Greenify Landing Page Walkthrough

I have successfully built the **Greenify Eco-Friendly Product Landing Page** using React, Vite, and Tailwind CSS. The implementation follows a modern, premium aesthetic with a focus on sustainability and user engagement.

## Design Highlights

- **Visuals**: Integrated high-quality, studio-grade imagery of eco-friendly products.
- **Glassmorphism**: Used semi-transparent surfaces with backdrop blur for the Navbar and CTA sections.
- **Color Palette**: A curated range of organic greens, warm ambers, and clean neutrals.
- **Typography**: Inter for readability and Outfit for bold, modern headings.
- **Animations**: implemented smooth scroll, float effects, and fade-in transitions.

## Project Structure

The project is organized into modular React components:

- [Navbar.jsx](file:///home/yukina/miniproject/ECOLOGICAL_FRONTEND/src/components/Navbar.jsx): Sticky, responsive navigation with glass effects.
- [Hero.jsx](file:///home/yukina/miniproject/ECOLOGICAL_FRONTEND/src/components/Hero.jsx): Catchy headline, CTA buttons, and floating product assets.
- [Features.jsx](file:///home/yukina/miniproject/ECOLOGICAL_FRONTEND/src/components/Features.jsx): Grid of sustainability certifications and benefits.
- [Products.jsx](file:///home/yukina/miniproject/ECOLOGICAL_FRONTEND/src/components/Products.jsx): Best-seller showcase with price tags and ratings.
- [Impact.jsx](file:///home/yukina/miniproject/ECOLOGICAL_FRONTEND/src/components/Impact.jsx): Animated environmental impact metrics.
- [Testimonials.jsx](file:///home/yukina/miniproject/ECOLOGICAL_FRONTEND/src/components/Testimonials.jsx): Customer reviews with a dark-themed contrast.

## Advanced Features
- **Authentication**: Modern Login/Signup page (`src/pages/Login.jsx`) with social auth buttons and eco-themed split layout.
- **Dashboard**: Personalized user dashboard (`src/pages/Dashboard.jsx`) with sidebar navigation, stats overview, and activity feed.
- **Routing**: Full client-side routing using `react-router-dom` in `src/App.jsx`.

## Asset Showcase

````carousel
![Premium Hero Image](/home/yukina/miniproject/ECOLOGICAL_FRONTEND/public/hero-image.png)
<!-- slide -->
![Sustainable Product Showcase](/home/yukina/miniproject/ECOLOGICAL_FRONTEND/public/product-1.png)
````

## Technical Implementation

### Design System
Custom tokens defined in `tailwind.config.js` (via `@theme` in Tailwind 4):
```css
@theme {
  --color-primary-600: #16a34a;
  --font-outfit: "Outfit", sans-serif;
  --animate-float: float 3s ease-in-out infinite;
}
```

### Build Verification
The project successfully builds for production:
```bash
vite v7.3.1 building client environment for production...
✓ 1731 modules transformed.
dist/index.html                   0.93 kB
dist/assets/index-DQubKgS4.css   31.72 kB
dist/assets/index-C-SCtrAs.js   225.10 kB
✓ built in 2.40s
```

## How to Run Local
1. Ensure Node.js is installed.
2. Run `npm run dev` to start the development server.
3. Access the site at `http://localhost:5173`.
