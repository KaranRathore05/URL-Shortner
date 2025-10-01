Bitlinks – URL Shortener

A fast and secure URL shortener built with Next.js, Node.js, and MongoDB. Easily shorten, share, and track links with analytics, custom aliases, and real-time click tracking.

Features

Shorten long URLs to clean, shareable links

Custom short URLs

Click tracking and analytics

Modern Next.js frontend with Geist fonts

Responsive design with sticky footer

Backend powered by Node.js/Express and MongoDB

Multiplatform deployment ready (Vercel, Netlify)

Tech Stack

Frontend: Next.js, React, Tailwind CSS (optional)

Backend: Node.js, Express, Next.js API Routes

Database: MongoDB (Atlas or local)

Fonts: Google Fonts – Geist & Geist Mono

Getting Started
1. Clone the repository
git clone https://github.com/KaranRathore05/URL-Shortner.git
cd bitlinks-url-shortener

2. Install dependencies
npm install

3. Set up environment variables

Create a .env.local file in the root:

MONGO_URI=your_mongodb_connection_string
NEXT_PUBLIC_API_KEY=your_api_key_if_any


You can also refer to .env.example for required variables.

4. Run locally
npm run dev


Visit http://localhost:3000

5. Build for production
npm run build
npm start

Deployment

Recommended: Vercel (official Next.js hosting)

Add your .env variables in Vercel dashboard under Environment Variables.

Vercel handles Next.js build automatically.

Folder Structure
/app
  layout.js       # Root layout with Navbar & Footer
/components
  Navbar.js
  Footer.js
/pages
  api/shorten.js  # API route for shortening URLs
  index.js        # Homepage
/lib
  mongodb.js      # MongoDB connection
.env.example      # Example environment variables

Contributing

Fork the repository

Create a feature branch: git checkout -b feature-name

Commit changes: git commit -m "Add feature"

Push branch: git push origin feature-name

Open a pull request
