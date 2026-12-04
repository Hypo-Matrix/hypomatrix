# HypoMatrix v2

## Technologies

- Next JS
- Typescript
- TailwindCSS
- ShadCn

## Folder Structure

```
📦 project-root
├── 📂 src
│   ├── 📂 app
│   │   ├── 📜 layout.tsx       # Root layout
│   │   ├── 📜 page.tsx         # Main page (entry point)
│   │   └── ...                 # Additional routes and components
│   ├── 📂 components           # Reusable UI components
│   ├── 📂 assets               # Media files
│   ├── 📂 content              # All site content: edit these files to change the site
│   ├── 📂 lib                  # Library modules (e.g., API clients)
│   ├── 📂 styles               # Global and component-specific styles
│   └── 📂 utils                # Utility functions
├── 📂 public                   # Static assets (images, fonts, etc.)
├── 📜 .eslintrc.json           # ESLint configuration
├── 📜 .gitignore               # Git ignore file
├── 📜 next.config.js           # Next.js configuration
├── 📜 package.json             # Dependencies and scripts
└── 📜 README.md                # Project documentation
```

**Notes:**

- The `src` directory contains all application-specific code, promoting a clear separation from configuration files.
- The `public` directory remains in the root, serving static assets directly.
- Configuration files like `package.json`, `next.config.js`, and `.eslintrc.json` are also in the root directory.

## Content

There is no CMS. Everything the site shows lives in `src/content/`:

- `site.ts`: company details, navigation, footer links, stats, process steps
- `services.ts`, `projects.ts`, `team.ts`, `testimonials.ts`, `faqs.ts`, `careers.ts`, `legal.ts`
- `blog/`: one file per post; add a post by copying a file and adding it to `blog/index.ts`

Images go in `public/images/`. Page titles and descriptions for search engines are set in each
page with `pageMetadata` (`src/lib/seo.ts`); `sitemap.xml` and `robots.txt` are generated from the content.
