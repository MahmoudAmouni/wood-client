<div align="center">
  <img src="https://woodspixel.netlify.app/icon.svg" alt="Wood & Co Logo" width="120" height="120" />
  <h1>Wood & Co — Frontend</h1>
  <p>Next.js (App Router, TypeScript, Tailwind v4) public site + admin CMS.</p>
  <p><strong>Live Review: <a href="https://woodspixel.netlify.app/">https://woodspixel.netlify.app/</a></strong></p>
</div>

---

## 🚀 Setup

```bash
npm install
cp .env.example .env.local   # Point at your running backend
npm run dev                  # Start local server at http://localhost:3000
```

> **Note:** Requires the backend (`wood-server`) running. See its README for setup and demo login credentials.

## ⚙️ Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL of the backend API (e.g. `http://localhost:4000/api`) |

## 🏗️ Architecture

- **UI & Fetching:** Layered architecture where UI components use `lib/api` modules, avoiding direct `fetch` calls.
- **Components:** Server Components for public pages; interactive client components for the dashboard.
- **Authentication:** Token-based auth with silent refresh, protected by Next.js middleware.

## 🚀 Deployment

- Deploy to Vercel or any Next.js-compatible host.
- Set `NEXT_PUBLIC_API_URL` to your deployed backend's API endpoint.
