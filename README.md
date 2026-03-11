# My Site

A minimal personal website with a Markdown-powered blog. Built with Next.js, TypeScript, and Tailwind CSS. Deploys automatically to Vercel when you push to GitHub.

---

## Running Locally

**Requirements**: [Node.js](https://nodejs.org) (v18 or later)

1. Open a terminal and navigate to this folder:
   ```
   cd Blog
   ```

2. Install dependencies (only needed once):
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Adding a Blog Post

1. Create a new file in `content/blog/`, for example:
   ```
   content/blog/my-new-post.md
   ```

2. Add frontmatter at the top of the file:
   ```markdown
   ---
   title: My New Post
   date: 2026-03-15
   description: A short description of the post.
   ---

   # My New Post

   Write your content here using Markdown.
   ```

3. Save the file and push to GitHub — the site rebuilds automatically.

The filename (without `.md`) becomes the URL. `my-new-post.md` → `/blog/my-new-post`.

---

## Customizing the Site

- **Your name and intro**: Edit `app/page.tsx`
- **Social links**: Edit `components/Footer.tsx`
- **Site title**: Edit `app/layout.tsx` (the `metadata` export)
- **Header site name**: Edit `components/Header.tsx`

---

## Deploying with Vercel

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **Add New Project** and import your repository
4. Set the **Root Directory** to `Blog`
5. Click **Deploy**

From that point on, every push to `main` triggers a new deploy automatically.
