# Build a Simple Personal Website + Markdown Blog

You are helping scaffold a simple personal website and blog. The user is not a developer, so the project must prioritize simplicity, maintainability, and clarity.

Your task is to generate the full project structure and core code needed to run the site locally and deploy it to Vercel.

Do not over-engineer the solution.


--------------------------------------------------
PROJECT GOALS
--------------------------------------------------

Build a minimal personal website with a Markdown-powered blog.

The site should:

- Be fully static
- Use Markdown files for blog posts
- Be hosted in a GitHub repository
- Deploy automatically with Vercel
- Require no backend or database
- Be easy to update by editing Markdown files

The user should only need to:

1. Add a Markdown file
2. Push to GitHub

Then the site updates automatically.


--------------------------------------------------
TECHNOLOGY REQUIREMENTS
--------------------------------------------------

Use the following stack:

Framework:
Next.js (latest version, App Router)

Language:
TypeScript

Styling:
Tailwind CSS

Markdown parsing:
gray-matter
remark
remark-html

Hosting:
GitHub + Vercel

The project should remain lightweight with minimal dependencies.


--------------------------------------------------
CORE WEBSITE PAGES
--------------------------------------------------

Home Page "/"

The homepage should include:

- A hero section with site title and short intro
- A short About section
- A Featured Blog Posts section showing the most recent posts
- Social links (LinkedIn, GitHub placeholders)

The design should be clean and minimal.


--------------------------------------------------

Blog Index "/blog"

This page should show a list of all blog posts.

Each post card should include:

- Title
- Date
- Description

Posts should be sorted newest to oldest.


--------------------------------------------------

Blog Post Page "/blog/[slug]"

Each blog post should be rendered from a Markdown file.

The page should display:

- Title
- Date
- Description
- Rendered Markdown content


--------------------------------------------------
CONTENT SYSTEM
--------------------------------------------------

All blog content must live in this directory:

/content/blog/

Each post should be a Markdown file.

Example file:

content/blog/my-first-post.md


Example Markdown format:

---
title: My First Post
date: 2026-03-10
description: My first blog post
---

# My First Post

Write the blog post here using Markdown.


Use gray-matter to parse frontmatter.


--------------------------------------------------
PROJECT FOLDER STRUCTURE
--------------------------------------------------

Generate the project with this structure:

app/
  layout.tsx
  page.tsx

  blog/
    page.tsx
    [slug]/
      page.tsx

components/
  Header.tsx
  Footer.tsx
  BlogCard.tsx

content/
  blog/
    example-post.md

lib/
  posts.ts

public/

styles/


--------------------------------------------------
CORE FUNCTIONALITY
--------------------------------------------------

Implement a simple Markdown blog system.

Create a helper module at:

lib/posts.ts

This module should:

- Read Markdown files from /content/blog
- Parse frontmatter using gray-matter
- Return blog metadata
- Generate slugs from filenames
- Sort posts by date


Functions required:

getAllPosts()
getPostBySlug(slug)
getAllSlugs()


--------------------------------------------------
BLOG INDEX LOGIC
--------------------------------------------------

The /blog page should:

- Load all posts
- Sort by date
- Render blog cards
- Link each card to /blog/[slug]


--------------------------------------------------
BLOG POST PAGE LOGIC
--------------------------------------------------

The dynamic blog page should:

- Use generateStaticParams()
- Load the Markdown file by slug
- Parse frontmatter
- Convert Markdown to HTML
- Render the content

All blog pages should be statically generated at build time.


--------------------------------------------------
STYLING REQUIREMENTS
--------------------------------------------------

Use Tailwind CSS.

Design goals:

- Minimal
- Clean
- Fast
- Readable
- Responsive

Avoid heavy UI frameworks.

The aesthetic should feel like a modern personal blog.


--------------------------------------------------
DEPLOYMENT REQUIREMENTS
--------------------------------------------------

The project must be compatible with:

GitHub
Vercel

Deployment process should be:

1. Push repo to GitHub
2. Connect repo to Vercel
3. Vercel automatically builds and deploys

No additional configuration should be required.


--------------------------------------------------
UPDATING THE BLOG
--------------------------------------------------

Adding a new blog post should require only:

1. Create a Markdown file in /content/blog
2. Add frontmatter
3. Push to GitHub

The site should automatically rebuild.


--------------------------------------------------
DELIVERABLES
--------------------------------------------------

Generate:

- Full project folder structure
- All necessary files
- Minimal working components
- Example blog post
- Working Markdown rendering
- Clean Tailwind styling

Also include a short README explaining:

- How to run locally
- How to add blog posts
- How to deploy with Vercel


--------------------------------------------------
IMPORTANT CONSTRAINTS
--------------------------------------------------

Prioritize:

- simplicity
- readability
- maintainability
- minimal configuration

Avoid complex abstractions.

Assume the user has little coding experience.

The project should be easy to understand and modify.