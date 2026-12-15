# AMAYRA STUDIOS

React + Vite + Tailwind CSS (JSX only) with React Router, Lucide React and React Icons.

## Run

```bash
npm install
npm run dev
```

## Structure

```
src/
  assets/       images, icons
  components/   common, layout, sections, ui (reusable)
  config/       colors.js (brand colors), site settings
  data/         static content (services, posts, nav links)
  hooks/        custom hooks
  layouts/      page shells (navbar + footer)
  pages/        Home, About, Services, Industries, Insights, Contact
  routes/       router configuration
  utils/        helpers (validation, formatting)
```

Pages: Home, About Us, Services, Industries, Insights (search + category filters), Contact Us (validated form), plus a 404 page.

Brand colors live in `src/config/colors.js` and feed `tailwind.config.js`.
Use `bg-navy`, `text-teal`, `bg-orange`, etc. Alias `@` points to `src/`.
