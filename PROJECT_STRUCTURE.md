# Brand Vector - LogoVault

A Next.js application for browsing and downloading brand vector logos.

## Project Structure

```
brand-vector/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── alphabet/          # API Routes
│   │   │       ├── logos/
│   │   │       │   ├── route.js   # GET all logos
│   │   │       │   └── [id]/
│   │   │       │       └── route.js  # GET single logo
│   │   │       ├── proxy/
│   │   │       │   └── route.js   # Proxy SVG download
│   │   │       ├── increment-download/
│   │   │       │   └── [id]/
│   │   │       │       └── route.js  # PATCH download count
│   │   │       ├── top-downloads/
│   │   │       │   └── route.js   # GET top downloads
│   │   │       ├── random/
│   │   │       │   └── route.js   # GET random logos
│   │   │       └── search/
│   │   │           └── route.js   # GET search results
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/
│   │   └── Navbar.js              # Navigation component
│   ├── lib/
│   │   └── db.js                  # MongoDB connection
│   ├── models/
│   │   └── Alphabet.js            # Mongoose model
│   ├── services/
│   │   └── alphabetService.js     # Business logic
│   └── constants/
│       └── responseMessages.js    # API response constants
├── public/
├── .env.local                     # Environment variables
└── package.json
```

## API Endpoints

### Base URL: `/api/alphabet`

- **GET** `/logos` - Get all logos or filtered by alphabet
  - Query params: `alphabet`, `page`
  
- **GET** `/logos/:id` - Get single logo by ID

- **GET** `/proxy` - Proxy SVG download
  - Query params: `url`

- **PATCH** `/increment-download/:id` - Increment download count

- **GET** `/top-downloads` - Get top 12 downloaded logos

- **GET** `/random` - Get 12 random logos

- **GET** `/search` - Search logos
  - Query params: `name`, `logo_url`

## Environment Variables

Create a `.env.local` file with:

```
MONGO_URL="your_mongodb_connection_string"
```

## Running the Project

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Features

- ✅ Full backend integrated with Next.js API routes
- ✅ MongoDB database connection
- ✅ Logo browsing by alphabet
- ✅ Search functionality
- ✅ Download tracking
- ✅ Top downloads
- ✅ Random logo generator
- ✅ Responsive Navbar
- ✅ SVG proxy download

## Tech Stack

- Next.js 16
- React 19
- MongoDB with Mongoose
- Tailwind CSS
- Axios
