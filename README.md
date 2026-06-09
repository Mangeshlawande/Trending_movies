# 🎬 Like — Movie Discovery App

> Find Movies You'll Enjoy Without the Hassle

A fast, modern movie discovery app built with **React 19**, **Vite**, **Tailwind CSS 4**, and **Appwrite**. Search millions of movies via the TMDB API and see what's trending based on real-time search analytics.

---

## ✨ Features

- 🔍 **Instant Search** — Debounced movie search powered by the TMDB API
- 🔥 **Trending Section** — Top 5 movies ranked by how often users search for them
- 📊 **Search Analytics** — Every search is tracked in Appwrite's database to surface trending content
- ⚡ **Blazing Fast** — Built on Vite 8 with React 19 for near-instant HMR
- 🎨 **Polished UI** — Tailwind CSS 4 with a gradient-rich dark theme

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS 4 |
| Backend / Database | Appwrite (TablesDB) |
| Movie Data | TMDB API v3 |
| Debounce | react-use `useDebounce` |

---

## 📁 Project Structure

```
like/
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx       # Individual movie card
│   │   ├── Search.jsx          # Search input component
│   │   └── spinner.jsx         # Loading spinner
│   ├── assets/                 # Static assets (hero image, SVGs)
│   ├── App.jsx                 # Root component — state & data fetching
│   ├── App.css                 # Global component styles
│   ├── appwrite.js             # Appwrite client + DB helpers
│   ├── index.css               # Tailwind base styles
│   └── main.jsx                # React entry point
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- An [Appwrite](https://appwrite.io/) account with a project and database set up
- A [TMDB API](https://www.themoviedb.org/documentation/api) key

### 1. Clone the repository

```bash
git clone https://github.com/your-username/like.git
cd like
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
VITE_TMDB_API_KEY=your_tmdb_bearer_token

VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_TABLE_ID=your_table_id
```

> ⚠️ Never commit `.env.local` — it is already listed in `.gitignore`.

### 4. Set up Appwrite

In your Appwrite project, create a database and a table with the following columns:

| Column | Type |
|---|---|
| `searchTerm` | String |
| `count` | Integer |
| `movie_id` | Integer |
| `poster_url` | String (nullable) |

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Build for production (`dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## 🔄 How It Works

1. On load, the app fetches trending movies from Appwrite (ranked by `count`).
2. As the user types, a 500ms debounce fires and calls the TMDB `/search/movie` endpoint.
3. If the query is ≥ 3 characters and returns results, `updateSearchCount` is called on Appwrite — either incrementing an existing row or creating a new one.
4. The trending list is then refreshed to reflect the latest counts.

---

## 🌐 Deployment

```bash
npm run build
```

Deploy the `dist/` folder to **Vercel**, **Netlify**, or **Cloudflare Pages**. Set your environment variables in the platform dashboard — never in the repo.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes following [Conventional Commits](https://www.conventionalcommits.org/)
4. Push and open a Pull Request

---

## 📄 License

This project is private. All rights reserved.
