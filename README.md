# Terravive AI - Ecological Intelligence Platform

A modern Next.js application for ecological design intelligence, featuring AI-powered plant guilds, carbon tracking, site analysis, and comprehensive ecological design tools.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Groq API key (for AI Oracles feature)

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables template
cp .env.example .env.local

# Edit .env.local and add your API keys
# GROQ_API_KEY=your_groq_api_key_here
# AUTH_SECRET=your_random_secret_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📋 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Required: Groq API for AI Oracles
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL_ID=llama-3.1-8b-instant

# Required: Authentication secret (generate a random string)
AUTH_SECRET=your_random_secret_minimum_32_characters
```

**Security Notes:**
- Never commit `.env.local` to version control
- Use strong, random values for `AUTH_SECRET` in production
- Rotate API keys regularly

## 🏗️ Project Structure

```
terravive-next/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes (auth, oracle-chat)
│   ├── dashboard/         # Main dashboard
│   ├── design-studio/     # 3D guild visualization
│   ├── oracles/           # AI Oracle chat interface
│   └── ...                # Other feature pages
├── components/            # React components
│   ├── layout/           # Layout components (Sidebar, LayoutWrapper)
│   └── ui/               # UI primitives (Card, etc.)
├── lib/                  # Core libraries
│   ├── auth/             # Authentication (session, users)
│   ├── data/             # Static data modules
│   ├── store/            # Zustand state management
│   └── types/            # TypeScript type definitions
└── public/               # Static assets
```

## ✨ Key Features

### Core Functionality
- **Dashboard** - Real-time metrics, performance charts, and platform overview
- **3D Design Studio** - Interactive isometric guild visualization with layer controls
- **Site Analysis** - Location intelligence, ecoregion data, and site profiling
- **Plant Database** - Comprehensive searchable plant library with filters
- **Guild Generator** - 7-layer polyculture guild builder
- **AI Oracles** - Expert ecological guidance powered by Groq/Llama
- **Carbon Tracking** - Sequestration calculations and impact analysis
- **Budget Calculator** - Cost comparison and ROI projections

### Additional Features
- **Authentication** - Secure login/signup with session management
- **User Profiles** - Account management and preferences
- **Seed Banking** - Priority species and conservation data
- **Lifecycle Analysis** - Material LCA and plant lifecycle costs
- **Container Gardens** - Seasonal container recipes
- **Ecological Memory** - Knowledge domains and governance

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Charts:** Recharts
- **Icons:** Lucide React
- **UI Components:** Radix UI primitives
- **Authentication:** Custom JWT-style sessions

## 📦 Deployment

### Vercel (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard:
   - `GROQ_API_KEY`
   - `GROQ_MODEL_ID` (optional, defaults to `llama-3.1-8b-instant`)
   - `AUTH_SECRET`
4. Deploy

### Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
```

### Other Platforms

The app can be deployed to any platform supporting Node.js:
- Railway
- Render
- AWS Amplify
- Netlify (with Next.js plugin)
- Self-hosted servers

## 🔒 Security Considerations

- **Authentication:** Uses HTTP-only cookies for session management
- **API Keys:** Server-side only, never exposed to client
- **User Data:** Stored in `.data/users.json` (consider database for production)
- **Secrets:** Use strong, random `AUTH_SECRET` in production
- **HTTPS:** Always use HTTPS in production

## 📝 Development

### Code Quality

```bash
# Run linter
npm run lint

# Type checking (via TypeScript)
npm run build
```

### Adding New Features

1. Create page in `app/[feature-name]/page.tsx`
2. Add data module in `lib/data/[feature-name].ts` if needed
3. Update navigation in `lib/data/navigation.ts`
4. Add types in `lib/types/` if needed

## 🐛 Troubleshooting

### Build Errors
- Ensure all environment variables are set
- Run `npm install` to ensure dependencies are installed
- Check Node.js version (18+ required)

### Authentication Issues
- Verify `AUTH_SECRET` is set and consistent
- Clear browser cookies if session issues persist
- Check `.data/users.json` permissions

### API Errors
- Verify `GROQ_API_KEY` is valid
- Check API rate limits
- Review server logs for detailed error messages

## 📄 License

Private - All rights reserved

## 🤝 Contributing

This is a private project. For questions or issues, contact the development team.

---

**Built with ❤️ for ecological restoration and regenerative design**
