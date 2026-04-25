# USP Unstoppable - eFootball Clan Website

A modern, full-stack web application for the USP Unstoppable eFootball clan. Features a public-facing website with player profiles, matches, tournaments, and recruitment, plus a comprehensive admin dashboard for content management.

## Features

### Public Pages
- **Home**: Hero section with countdown timer and featured content
- **Players**: Browse elite squad with detailed stats (pace, shooting, passing, etc.)
- **Matches**: View upcoming and past match results
- **Tournaments**: Browse tournament schedules and formats
- **News**: Read latest clan updates and announcements
- **Gallery**: Photo gallery from events and tournaments
- **Standings**: League tables and tournament standings
- **Recruitment**: Apply to join the clan with position selection

### Admin Dashboard
- **Players Management**: Add/edit player profiles with ratings and stats
- **Matches Management**: Create and update match records
- **News Management**: Publish articles with categories
- **Recruitment Management**: Review and manage player applications
- **Tournaments Management**: (Coming soon) Manage tournaments and brackets
- **Gallery Management**: (Coming soon) Upload and organize photos
- **Transfers Management**: Track player movements
- **Trophies Management**: Record achievements

## Tech Stack

- **Frontend**: Next.js 16 with React 19, Tailwind CSS
- **Authentication**: NextAuth v5 with credentials provider
- **Database**: Neon PostgreSQL
- **File Storage**: Vercel Blob
- **Styling**: Custom dark theme with gold accents (USP brand colors)
- **Fonts**: Bebas Neue (headings) + Inter (body)

## Setup Instructions

### 1. Prerequisites

- Node.js 18+ with pnpm
- Neon PostgreSQL account
- Vercel Blob account (or Vercel project with Blob integration)

### 2. Clone & Install

```bash
git clone <your-repo>
cd usp-unstoppable
pnpm install
```

### 3. Environment Variables

Create a `.env.local` file:

```env
# Database (Neon PostgreSQL)
DATABASE_URL=postgresql://user:password@host/database

# File Storage (Vercel Blob)
BLOB_READ_WRITE_TOKEN=your_blob_token

# Admin Authentication - bcrypt hash of your admin password
ADMIN_PASSWORD_HASH=$2a$10$...your_bcrypt_hash

# NextAuth Configuration
NEXTAUTH_SECRET=generate_with: openssl rand -base64 32
NEXTAUTH_URL=http://localhost:3000
```

### 4. Generate Admin Password Hash

```bash
node -e "const bcrypt = require('bcryptjs'); bcrypt.hash('your_password', 10, (err, hash) => console.log(hash));"
```

### 5. Setup Database

Run the migration script:

```bash
node scripts/setup-db.js
```

Or manually execute `/scripts/init-db.sql` in your Neon console.

### 6. Start Development Server

```bash
pnpm dev
```

Visit http://localhost:3000

### 7. Admin Login

1. Go to http://localhost:3000/admin/login
2. Enter your admin password
3. Access the dashboard at http://localhost:3000/admin

## Project Structure

```
app/
├── api/
│   ├── admin/           # Admin API routes
│   ├── auth/            # NextAuth routes
│   └── recruitment/     # Public recruitment form submission
├── admin/
│   ├── login/           # Admin login page
│   ├── players/         # Player management
│   ├── matches/         # Match management
│   ├── news/            # News management
│   ├── recruitment/     # Application review
│   └── [other sections]/
├── players/             # Player directory
├── matches/             # Match results & schedule
├── tournaments/         # Tournament listings
├── news/                # News articles
├── gallery/             # Photo gallery
├── recruitment/         # Join application
└── page.tsx             # Home page

components/
├── header.tsx           # Navigation header
├── mobile-bottom-nav.tsx # Mobile navigation
├── match-card.tsx       # Match card component
├── player-card.tsx      # Player profile card
├── countdown-timer.tsx   # Countdown timer
└── ui/                  # shadcn/ui components

scripts/
├── init-db.sql          # Database schema
└── setup-db.js          # Database initialization script

auth.ts                  # NextAuth configuration
auth.config.ts           # NextAuth providers
proxy.js                 # NextAuth middleware
```

## Database Schema

The application uses 11 tables:

- **players**: Player profiles with stats
- **matches**: Match records and results
- **tournaments**: Tournament information
- **tournament_standings**: League tables
- **bracket_matches**: Knockout tournament brackets
- **news**: Articles and announcements
- **gallery**: Event photos
- **recruitment**: Player applications
- **transfers**: Player movement records
- **trophies**: Achievement records
- **settings**: Configuration

## Features in Detail

### Admin Panel
- Password-protected admin login (single admin user)
- Responsive dashboard layout
- Real-time form submission and validation
- Database-backed content management

### Public Frontend
- Mobile-first responsive design
- Sticky header with navigation
- Mobile bottom nav bar
- Dark theme with gold accent (brand colors)
- Countdown timer for events
- Player cards with stats visualization
- Match cards with live status

### API Routes
- `/api/recruitment` - Form submission
- `/api/admin/players` - CRUD operations
- `/api/admin/matches` - CRUD operations
- `/api/admin/news` - CRUD operations
- `/api/auth/[...nextauth]` - Authentication

## Customization

### Theme Colors
Edit `/app/globals.css` CSS variables:
- `--background`: Dark background
- `--accent`: Gold (#d4af37)
- `--foreground`: Light text

### Fonts
Edit `/app/layout.tsx` to change fonts from Google Fonts

### Navigation
Edit component files to add/remove menu items

## Deployment

### Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Connect Neon database
5. Enable Vercel Blob integration
6. Deploy!

```bash
vercel deploy
```

## API Documentation

### Public APIs

#### POST /api/recruitment
Submit a player application

**Request:**
```json
{
  "name": "Player Name",
  "email": "email@example.com",
  "phone": "1234567890",
  "position": "Forward",
  "experience": "5 years competitive experience",
  "videoUrl": "https://youtube.com/..."
}
```

### Admin APIs

All admin routes require authentication.

#### GET /api/admin/players
Get all players

#### POST /api/admin/players
Create new player

#### GET /api/admin/matches
Get all matches

#### POST /api/admin/matches
Create new match

#### GET /api/admin/news
Get all news articles

#### POST /api/admin/news
Create new article

#### GET /api/admin/recruitment
Get all applications

#### PATCH /api/admin/recruitment/[id]
Update application status

## Troubleshooting

### Database Connection Issues
- Check `DATABASE_URL` is correct
- Ensure Neon IP whitelist includes your server
- Verify database exists and tables are created

### Admin Login Not Working
- Verify `ADMIN_PASSWORD_HASH` environment variable
- Generate new hash if needed
- Clear browser cookies and try again

### Images Not Loading
- Check `BLOB_READ_WRITE_TOKEN` is correct
- Verify Blob storage is enabled in Vercel
- Check file permissions in Blob storage

## Future Enhancements

- [ ] Complete tournament bracket system
- [ ] Image upload functionality
- [ ] Email notifications
- [ ] Player transfer market
- [ ] Match replay videos
- [ ] User comments/discussions
- [ ] Mobile app

## Support

For issues or questions, contact the development team or create an issue in the repository.

## License

Internal use only. All rights reserved USP Unstoppable.
