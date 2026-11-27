# After the Shutter — Architecture & Tech Stack Plan

## Overview

A minimalistic, light-themed photography portfolio and blog website. Nature-inspired color palette with clean typography, soothing animations, and a masonry gallery layout.

---

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Framework** | Next.js 15 (App Router) | SSG for speed, API routes for admin, free Vercel deploy |
| **Language** | TypeScript | Type safety, better DX |
| **Styling** | Tailwind CSS v4 | Minimalistic utility-first CSS, great typography control |
| **Fonts** | Google Fonts — *Playfair Display* (headings) + *Inter* (body) | Elegant serif + clean sans-serif pairing |
| **Animations** | Framer Motion | Subtle page transitions, scroll reveals, hover effects |
| **Gallery** | Custom CSS masonry + react-photo-album | True masonry layout, handles random aspect ratios |
| **Lightbox** | yet-another-react-lightbox | Full-screen photo viewing |
| **Blog Editor** | Tiptap (rich text editor) | Full-featured: bold, italic, colors, image embeds, captions |
| **Blog Storage** | MDX files + JSON metadata | No database needed, stored in project |
| **Auth** | NextAuth.js (Credentials provider) | Single admin user, env-based password |
| **Images** | Cloudinary | CDN, auto-optimization, drag-and-drop upload widget |
| **Icons** | Lucide React | Clean, minimal icon set |
| **Deployment** | Vercel (free tier) | Zero-config Next.js hosting, global CDN |

---

## Color Palette — Nature-Inspired Light Theme

```
Primary:        #2D5016  (Deep Forest Green — accents, links)
Primary Light:  #4A7C28  (Leaf Green — hover states)
Background:     #FAFAF8  (Warm Off-White — page background)
Surface:        #FFFFFF  (Pure White — cards, photo borders)
Text Primary:   #1A1A1A  (Near Black — headings)
Text Secondary: #6B6B6B  (Warm Gray — body text, captions)
Text Muted:     #9B9B9B  (Light Gray — metadata, dates)
Border:         #E8E6E3  (Warm Light Gray — subtle dividers)
Accent:         #8B7355  (Earthy Brown — tags, secondary accents)
```

---

## Site Map & Page Structure

```mermaid
graph TD
    A[Home /] --> B[Portfolio /portfolio]
    A --> C[Blog /blog]
    A --> D[About /about]
    A --> E[Contact /contact]
    B --> F[Gallery View - Masonry Grid]
    B --> G[Photo Lightbox - Full Screen]
    C --> H[Blog List /blog]
    H --> I[Blog Post /blog/slug]
    J[Admin /admin] --> K[Login /admin/login]
    J --> L[Dashboard /admin/dashboard]
    L --> M[Blog Editor /admin/blog/new]
    L --> N[Blog Editor /admin/blog/edit/slug]
    L --> O[Gallery Manager /admin/gallery]
```

### Pages

| Route | Description | Rendering |
|-------|-------------|-----------|
| `/` | Hero image, tagline, featured work, latest blog posts | SSG |
| `/portfolio` | Masonry grid gallery with all photos | SSG |
| `/blog` | Blog listing with cover images, titles, dates | SSG |
| `/blog/[slug]` | Individual blog post with rich content | SSG |
| `/about` | Photographer bio, story, equipment | SSG |
| `/contact` | Contact form or social links | SSG |
| `/admin/login` | Admin login form | CSR |
| `/admin/dashboard` | Admin overview | CSR (protected) |
| `/admin/blog/new` | Tiptap rich text blog editor | CSR (protected) |
| `/admin/blog/edit/[slug]` | Edit existing blog post | CSR (protected) |
| `/admin/gallery` | Upload/manage/reorder gallery photos | CSR (protected) |

---

## Data Architecture — No Database

### Gallery Metadata — `content/gallery.json`
```json
[
  {
    "id": "img_001",
    "src": "https://res.cloudinary.com/yourcloud/image/upload/v123/gallery/mountain-sunrise.jpg",
    "alt": "Mountain sunrise over misty valleys",
    "caption": "Himalayan sunrise, 5:30 AM",
    "width": 4000,
    "height": 2667,
    "tags": ["mountains", "sunrise", "landscape"],
    "featured": true,
    "order": 1,
    "dateAdded": "2026-10-15"
  }
]
```

### Blog Posts — `content/blog/[slug].mdx`
Each blog post is an MDX file with frontmatter:
```mdx
---
title: "Chasing Light in Ladakh"
slug: "chasing-light-ladakh"
date: "2026-10-20"
coverImage: "https://res.cloudinary.com/.../ladakh-cover.jpg"
excerpt: "A 10-day journey through the cold desert..."
tags: ["travel", "ladakh", "landscape"]
published: true
---

Blog content here with **rich text**, images, and more...
```

### Blog Index — `content/blog-index.json`
```json
[
  {
    "slug": "chasing-light-ladakh",
    "title": "Chasing Light in Ladakh",
    "date": "2026-10-20",
    "coverImage": "https://res.cloudinary.com/.../ladakh-cover.jpg",
    "excerpt": "A 10-day journey through the cold desert...",
    "tags": ["travel", "ladakh"],
    "published": true
  }
]
```

---

## Admin Panel Architecture

### Authentication Flow
```mermaid
graph LR
    A[/admin/login] -->|Credentials| B[NextAuth API]
    B -->|Verify against ENV vars| C{Match?}
    C -->|Yes| D[JWT Session Created]
    C -->|No| E[Error Message]
    D --> F[Redirect to /admin/dashboard]
    F --> G[Protected Admin Routes]
```

- Single admin user credentials stored in `.env.local`:
  ```
  ADMIN_EMAIL=your@email.com
  ADMIN_PASSWORD_HASH=bcrypt_hash_here
  NEXTAUTH_SECRET=random_secret
  ```

### Blog Editor Features — Tiptap
- **Formatting**: Bold, Italic, Underline, Strikethrough
- **Headings**: H1–H4
- **Lists**: Bullet, Numbered
- **Text Color** and **Highlight**
- **Font Size** selector
- **Links** with preview
- **Block Quote**
- **Code Block**
- **Image Upload**: Drag-and-drop → Cloudinary → embed URL
- **Video Embed**: Drag-and-drop → Cloudinary → embed
- **Image Captions**: Toggle-able caption field under each image
- **Horizontal Rule** divider
- **Undo/Redo**

### How Blog Publishing Works
1. Admin writes blog in Tiptap editor
2. On Save, the content is serialized to HTML
3. An API route writes the blog as an MDX file to `content/blog/`
4. Blog index JSON is updated
5. Vercel redeploys on push — OR — we use ISR (Incremental Static Regeneration) to pick up new content

> **Note**: For a no-database setup, the admin panel will work in **local development mode**. You run the dev server locally, write/edit blogs, and then push the changes to Git → Vercel redeploys. This is the simplest and most reliable approach for file-based content.

---

## Gallery — Masonry Grid Design

```
┌─────────┬───────────┬─────────┐
│         │           │         │
│  Photo  │   Photo   │  Photo  │
│  3:2    │   2:3     │  16:9   │
│         │           │         │
│         │           ├─────────┤
├─────────┤           │         │
│         │           │  Photo  │
│  Photo  ├───────────┤  1:1    │
│  4:5    │           │         │
│         │   Photo   ├─────────┤
│         │   3:4     │         │
├─────────┤           │  Photo  │
│         │           │  4:3    │
│  Photo  │           │         │
│  16:9   │           │         │
└─────────┴───────────┴─────────┘
  ↑ Thin white borders around each
  ↑ Responsive: 3 cols → 2 cols → 1 col
```

- **CSS columns** or **react-photo-album** for true masonry
- Thin white border (2-3px) around each image
- Subtle fade-in animation on scroll (Framer Motion)
- Click to open **lightbox** with navigation arrows
- Responsive: 3 columns on desktop, 2 on tablet, 1 on mobile

---

## Animation Strategy — Subtle and Soothing

| Element | Animation | Trigger |
|---------|-----------|---------|
| Page transitions | Fade + slight upward slide | Route change |
| Gallery photos | Staggered fade-in | Scroll into view |
| Navigation | Smooth underline on hover | Hover |
| Hero section | Slow Ken Burns effect on hero image | Page load |
| Blog cards | Slight lift + shadow on hover | Hover |
| Lightbox | Smooth zoom from thumbnail | Click |
| Admin panel | No fancy animations — functional | N/A |

---

## Project Structure

```
after-the-shutter/
├── public/
│   └── fonts/
├── content/
│   ├── gallery.json          # Gallery metadata
│   ├── blog-index.json       # Blog listing index
│   └── blog/
│       ├── chasing-light.mdx # Individual blog posts
│       └── ...
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout with nav + footer
│   │   ├── page.tsx          # Home page
│   │   ├── portfolio/
│   │   │   └── page.tsx      # Masonry gallery
│   │   ├── blog/
│   │   │   ├── page.tsx      # Blog listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx  # Individual blog post
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── admin/
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── blog/
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── edit/
│   │   │   │       └── [slug]/
│   │   │   │           └── page.tsx
│   │   │   └── gallery/
│   │   │       └── page.tsx
│   │   └── api/
│   │       ├── auth/
│   │       │   └── [...nextauth]/
│   │       │       └── route.ts
│   │       ├── blog/
│   │       │   └── route.ts   # CRUD for blog posts
│   │       ├── gallery/
│   │       │   └── route.ts   # CRUD for gallery items
│   │       └── upload/
│   │           └── route.ts   # Cloudinary upload handler
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── PageTransition.tsx
│   │   ├── gallery/
│   │   │   ├── MasonryGrid.tsx
│   │   │   ├── PhotoCard.tsx
│   │   │   └── Lightbox.tsx
│   │   ├── blog/
│   │   │   ├── BlogCard.tsx
│   │   │   ├── BlogContent.tsx
│   │   │   └── BlogEditor.tsx  # Tiptap editor
│   │   ├── home/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── FeaturedWork.tsx
│   │   │   └── LatestPosts.tsx
│   │   ├── admin/
│   │   │   ├── AdminSidebar.tsx
│   │   │   ├── ImageUploader.tsx
│   │   │   └── GalleryManager.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       └── Modal.tsx
│   ├── lib/
│   │   ├── auth.ts            # NextAuth config
│   │   ├── cloudinary.ts      # Cloudinary helpers
│   │   ├── blog.ts            # Read/write blog files
│   │   ├── gallery.ts         # Read/write gallery.json
│   │   └── utils.ts           # General utilities
│   └── styles/
│       └── globals.css        # Tailwind base + custom styles
├── .env.local                 # Secrets (not in git)
├── .env.example               # Template for env vars
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Key Dependencies

```json
{
  "dependencies": {
    "next": "^15.x",
    "react": "^19.x",
    "react-dom": "^19.x",
    "next-auth": "^4.x",
    "framer-motion": "^11.x",
    "react-photo-album": "^3.x",
    "yet-another-react-lightbox": "^3.x",
    "@tiptap/react": "^2.x",
    "@tiptap/starter-kit": "^2.x",
    "@tiptap/extension-color": "^2.x",
    "@tiptap/extension-image": "^2.x",
    "@tiptap/extension-underline": "^2.x",
    "@tiptap/extension-text-align": "^2.x",
    "@tiptap/extension-placeholder": "^2.x",
    "cloudinary": "^2.x",
    "bcryptjs": "^2.x",
    "lucide-react": "^0.x",
    "gray-matter": "^4.x",
    "next-mdx-remote": "^5.x"
  }
}
```

---

## Future Extensibility

The architecture is designed to easily add:
- **Trips Section**: New route `/trips` with its own content folder
- **Print Store**: New route `/shop` — can integrate Razorpay/Stripe later
- **Database Migration**: When you outgrow JSON files, swap to Supabase/PostgreSQL with minimal changes (just update the data access layer in `/lib/`)
- **CMS**: Can migrate to a headless CMS like Sanity or Contentful later

---

## Summary

This is a **JAMstack-style** photography portfolio:
- **Fast**: Static generation = instant page loads
- **Free**: Vercel free tier + Cloudinary free tier = zero cost
- **Simple**: No database, file-based content, Git-driven workflow
- **Beautiful**: Minimalistic design, nature-inspired palette, smooth animations
- **Functional**: Full admin panel with rich blog editor
- **Future-proof**: Easy to add trips, shop, or migrate to a database later
