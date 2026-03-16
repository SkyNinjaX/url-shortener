# 🔗 URL Shortener

A modern, lightweight URL shortener built with Node.js, Tailwind CSS, and MongoDB. Deployed on Vercel for instant loading with no cold starts.

![URL Shortener](https://img.shields.io/badge/Node.js-Express-purple?style=for-the-badge&logo=node.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb)
![Vercel](https://img.shields.io/badge/Hosted%20on-Vercel-000000?style=for-the-badge&logo=vercel)

## ✨ Features

- **Shorten URLs** - Generate short, shareable links instantly
- **Click Tracking** - Automatically tracks the number of clicks per URL
- **Modern UI** - Beautiful gradient design with Tailwind CSS
- **Responsive** - Works on desktop, tablet, and mobile
- **Recent URLs** - Saves your last 5 shortened URLs locally
- **One-Click Copy** - Copy shortened URLs to clipboard instantly
- **Fast Redirects** - Instant redirection with no cold starts
- **Serverless** - Deployed on Vercel for automatic scaling

## 🚀 Quick Start (Local Development)

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (free tier)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/doomzee/url-shortener.git
   cd url-shortener
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file:

   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/urlshortener
   MONGODB_DB_NAME=urlshortener
   PORT=3000
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open your browser:
   ```
   http://localhost:3000
   ```

## 🌐 Deploy to Vercel

### Step 1: Set up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Create a new cluster (free M0 tier)
3. Click **Connect** → **Connect your application**
4. Copy the connection string (looks like `mongodb+srv://...`)
5. Replace `<password>` with your database user password

### Step 2: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/doomzee/url-shortener.git
git push -u origin main
```

### Step 3: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click **Add New Project**
3. Import your GitHub repository
4. Add environment variables:
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `MONGODB_DB_NAME` - `urlshortener`
5. Click **Deploy**

### Step 4: Done! 🎉

Your URL shortener is now live with:

- ✅ No cold starts
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Auto-deploy on git push

## 🛠️ API Endpoints

| Method | Endpoint               | Description              |
| ------ | ---------------------- | ------------------------ |
| `POST` | `/api/shorten`         | Shorten a URL            |
| `GET`  | `/:shortCode`          | Redirect to original URL |
| `GET`  | `/api/info/:shortCode` | Get URL info (JSON)      |

### Example: Shorten a URL

```bash
curl -X POST https://your-app.vercel.app/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/very/long/url"}'
```

**Response:**

```json
{
  "shortCode": "abc123",
  "shortUrl": "https://your-app.vercel.app/abc123",
  "originalUrl": "https://example.com/very/long/url"
}
```

## 📁 Project Structure

```
URL Shortener/
├── api/
│   ├── shorten.js        # POST /api/shorten
│   ├── [shortCode].js    # GET /:shortCode (redirect)
│   └── info/
│       └── [shortCode].js # GET /api/info/:shortCode
├── public/
│   ├── index.html        # Main HTML page
│   ├── styles.css        # Custom CSS
│   └── app.js            # Frontend JavaScript
├── db.js                 # MongoDB connection
├── vercel.json           # Vercel configuration
├── package.json          # Dependencies
└── .env                  # Environment variables
```

## ⚙️ Environment Variables

| Variable          | Description                     | Example             |
| ----------------- | ------------------------------- | ------------------- |
| `MONGODB_URI`     | MongoDB Atlas connection string | `mongodb+srv://...` |
| `MONGODB_DB_NAME` | Database name                   | `urlshortener`      |
| `PORT`            | Local development port          | `3000`              |

## 🎨 Customization

- **Theme Colors**: Edit the gradient in `public/styles.css`
- **Short Code Length**: Change `nanoid(6)` in `api/shorten.js`
- **Database**: Modify `db.js` for different MongoDB collections

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👤 Credits

Made with ❤️ by **Doomzee**

- [Portfolio](https://doomzee.dev)
- [GitHub](https://github.com/doomzee)

---

<p align="center">If you like this project, please give it a ⭐ on GitHub!</p>
