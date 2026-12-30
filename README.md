# Foodieland. — Responsive Recipe Website (`EVEN` Folder)

A responsive, multi-page **Foodieland** recipe website built with **HTML5**, **CSS3**, and **Bootstrap 5.3.3**, faithfully implementing all 5 pages from the assigned Flowbase Figma template (`Cooking Template by Flowbase.co (Community).fig`).

---

## Live Links

| Resource | Link |
| :--- | :--- |
| **Live Website (GitHub Pages)** | https://jogonnath1.github.io/foodieland-responsive-recipe-website/ |
| **GitHub Repository** | https://github.com/jogonnath1/foodieland-responsive-recipe-website |
| **Live Personal Portfolio** | https://jogonnath1.github.io/personal-portfolio-website/projects.html |
| **Portfolio GitHub Repository** | https://github.com/jogonnath1/personal-portfolio-website |
| **Assigned Figma Design File** | https://drive.google.com/file/d/1frJRY_z0WkrR1PSztnRLfCbSOJ24Dp7Z/view?usp=drive_link |
| **Submission PDF (Clickable Links)** | [Foodieland_EVEN_Submission_Jogonnath_Das_Talukder.pdf](Foodieland_EVEN_Submission_Jogonnath_Das_Talukder.pdf) |

---

## Academic Submission Details

| Field | Details |
| :--- | :--- |
| **Student Name** | Jogonnath Das Talukder |
| **Student ID** | `0182320012101060` (**EVEN** folder assignment) |
| **Batch / Section** | Batch `62` — Section `B` |
| **Program** | B.Sc. in Computer Science & Engineering (CSE) — 4th Year (Exp. Spring 2027) |
| **Institution** | Leading University, Sylhet, Bangladesh |
| **Submitted To** | **Nargish Jahan**, Adjunct Lecturer |
| **Assignment** | Responsive Website Frontend — Foodieland (HTML, CSS & Bootstrap) |

---

## Pages Implemented (5 / 5 Figma Screens)

| Page | File | Highlights |
| :--- | :--- | :--- |
| **Home Page** | [`index.html`](index.html) | Sticky navbar, Hero Featured Recipe with floating **HANDPICKED RECIPES** SVG seal & peeking edge strips, 6 interactive Category cards with soft colored glow shadows, 8 *Simple and tasty recipes* + green *Healthy Food* promo card (slot #6), *Everyone can be a chef* section with floating ingredients, 4-column `@foodieland` Instagram feed, 8 *More Recipes*, newsletter card, footer |
| **Recipe Details** | [`recipe-details.html`](recipe-details.html) | *Healthy Japanese Fried Rice* header with prep/cook metadata, Print & Share circular actions, hero video preview modal + *Nutrition Information* card, interactive radio-circle ingredient & direction checklists (with strikethrough), *Other Recipe* sidebar + green promo card, *You may like these recipe too* grid |
| **Blog List Page** | [`blog.html`](blog.html) | *Blog & Article* header with live client-side search bar, 6 horizontal article cards with author avatars, *Tasty Recipes* sidebar + green promo card, interactive pagination |
| **Blog Post Page** | [`blog-post.html`](blog-post.html) | *Full Guide to Becoming a Professional Chef* hero, 5 Q&A sections, embedded photography, italic pull quote, sticky *SHARE THIS ON* social bar, recommended recipes |
| **Contact Page** | [`contact.html`](contact.html) | Chef portrait over sky gradient card, responsive Bootstrap 5 contact form (`Name`, `Email Address`, `Subject`, `Enquiry Type`, `Messages`) with validation & confirmation alert, newsletter & recommended recipes |

---

## Key Features & Best Practices

- **Bootstrap 5.3.3 Grid & Components:** Responsive navbar (`navbar-expand-lg`, hamburger collapse), `row-cols-*` / `col-lg-*` / `col-md-*` grids with mobile-safe gutters (`g-4 g-lg-5`), `needs-validation` form validation, `modal` video preview, and `alert` feedback.
- **Pixel-Faithful Design Tokens (`css/styles.css`):** CSS custom properties matching the Figma palette (`#E7FAFE`, `#E7F9FD`, `#FF7426` logo dot, `#FF6363` heart, `#357355 → #1D483B` promo gradient, `#FFFFFF` canvas), **Inter** & **Lobster** Google Fonts, `1280px` content grid inside `1440px` desktop canvas, subtle hairline dividers (`rgba(0,0,0,0.1)`).
- **Optimized Original Figma Assets:** All **52 unique images** extracted directly from the assigned `.fig` file and optimized from `133 MB` down to **`~5.4 MB`** with crisp 2× Retina sizing.
- **Lightweight Vanilla JS (`js/main.js`):** Interactive favorite hearts persisted in `localStorage`, homepage category filtering, Instagram like toggles, live blog search, pagination states, print & share-link clipboard copy, newsletter & contact form validation with toast feedback.
- **Accessibility & Responsive QA:** Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`), one `<h1>` per page, `alt` text on every image, `aria-label` / `aria-pressed`, `prefers-reduced-motion` support, print styles for recipes, and **zero horizontal overflow** across `1440×900`, `1366×768`, and `390×844` viewports.

---

## Screenshots

### Desktop — Home Hero & Chef Section
![Home Hero](screenshots/desktop-home-hero.png)
![Chef Section](screenshots/desktop-chef-section.png)

### Desktop — Recipes Grid & Inner Pages
![Recipes and Promo Card](screenshots/desktop-recipes-ad.png)
![Recipe Details](screenshots/desktop-recipe-details.png)
![Blog List](screenshots/desktop-blog.png)
![Contact Page](screenshots/desktop-contact.png)

### Mobile Responsive (`390×844`)
![Mobile Home](screenshots/mobile-home.png)
![Mobile Recipe Details](screenshots/mobile-recipe-details.png)

---

## Folder Structure (`EVEN/`)

```text
EVEN/
├── index.html
├── recipe-details.html
├── blog.html
├── blog-post.html
├── contact.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── images/          # 52 optimized assets extracted from the Figma file
├── screenshots/         # Verified desktop & mobile preview screenshots
├── Foodieland_EVEN_Submission_Jogonnath_Das_Talukder.pdf
└── README.md
```

---

## Tech Stack

- **HTML5** (semantic markup, accessible forms & landmarks)
- **CSS3** (custom properties, Flexbox/Grid polish, responsive media queries, print CSS)
- **Bootstrap 5.3.3** (layout grid, responsive navbar, modal, form validation)
- **Vanilla JavaScript (ES6+)** (client-side interactivity & `localStorage`)
- **Google Fonts** (`Inter` & `Lobster`)
- **GitHub Pages** (free static hosting)

---

## Attribution

Design template adapted from **Cooking Template by Flowbase.co (Community)** for academic coursework at Leading University, Sylhet.
