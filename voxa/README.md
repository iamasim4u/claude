# Voxa

**A voice that gets hired.**

Voxa is a mobile-first English language and career accelerator designed specifically for Arabic-native speakers (Saudi/GCC focus) starting from absolute zero (A0). Unlike gamified language apps, Voxa delivers real outcomes: learners progress from complete beginners to interview-ready professionals through a pronunciation-first methodology, real-world missions, and direct human coaching.

---

## Features

- **Pronunciation-First Learning**: Phoneme drills, minimal pairs, and shadowing for Arabic-native speakers
- **Real-World Missions**: Evidence-based progression with instructor verification
- **Interview Mirror**: Record and review yourself answering interview questions
- **Human Coaching**: Direct chat and voice calls with instructors
- **Phoneme Heatmap**: Visual mastery tracking for problem sounds (p/b, v/f, th)
- **Bilingual Support**: Full Arabic/English UI with RTL support
- **Offline Mode**: Download lessons and practice anywhere
- **Course Builder**: Instructors can create content without coding

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| Mobile App | React Native + Expo |
| Backend API | FastAPI (Python) |
| Database | PostgreSQL (Supabase) |
| Auth | Supabase Auth (Email OTP) |
| Storage | Supabase Storage |
| Realtime | Supabase Realtime |
| Video Calls | Jitsi Meet |
| CI/CD | GitHub Actions |
| Deployment | Railway (API), Expo EAS (Mobile) |

---

## Project Structure

```
voxa/
├── mobile/                 # React Native app
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── screens/       # Screen components
│   │   ├── navigation/    # Navigation setup
│   │   ├── contexts/      # React contexts (Auth, Language)
│   │   ├── services/      # API services (Supabase)
│   │   ├── hooks/         # Custom hooks
│   │   ├── i18n/          # Translations (EN/AR)
│   │   ├── utils/         # Theme, helpers
│   │   └── types/         # TypeScript types
│   └── App.tsx
├── backend/               # FastAPI service
│   ├── app/
│   │   ├── api/          # API routes
│   │   ├── core/         # Config, auth
│   │   ├── services/     # Business logic
│   │   └── main.py
│   └── requirements.txt
├── supabase/
│   └── migrations/       # Database schema
├── docs/                 # Documentation
│   ├── 01-PRD.md
│   ├── 02-UX-Architecture.md
│   ├── 03-System-Architecture.md
│   ├── 04-Data-Model.md
│   ├── 05-API-Spec.md
│   ├── 06-MVP-Build-Plan.md
│   ├── 08-Course-Builder-Plan.md
│   ├── 09-Analytics-Taxonomy.md
│   └── 10-Security-Privacy-Checklist.md
└── .github/workflows/    # CI/CD
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.11+
- Expo CLI
- Supabase account

### Environment Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/voxa.git
   cd voxa
   ```

2. **Set up Supabase**
   - Create a new Supabase project
   - Run migrations: `supabase/migrations/001_initial_schema.sql`
   - Copy project URL and anon key

3. **Configure environment variables**

   Mobile (`mobile/.env`):
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

   Backend (`backend/.env`):
   ```
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_KEY=your-service-role-key
   SUPABASE_JWT_SECRET=your-jwt-secret
   OPENAI_API_KEY=your-openai-key  # Optional, for Whisper API
   ```

### Running the Mobile App

```bash
cd mobile
npm install
npm start
```

Scan QR code with Expo Go (development) or build with EAS:
```bash
eas build --platform android --profile development
```

### Running the Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API docs available at: http://localhost:8000/docs

---

## Development

### Mobile App Commands

```bash
npm start          # Start Expo dev server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript check
npm test           # Run tests
```

### Backend Commands

```bash
uvicorn app.main:app --reload  # Start dev server
ruff check .                   # Lint
pytest                         # Run tests
```

### Database Migrations

Run migrations in Supabase SQL editor or use Supabase CLI:
```bash
supabase db push
```

---

## Documentation

- [Product Requirements (PRD)](docs/01-PRD.md)
- [UX Architecture](docs/02-UX-Architecture.md)
- [System Architecture](docs/03-System-Architecture.md)
- [Data Model](docs/04-Data-Model.md)
- [API Specification](docs/05-API-Spec.md)
- [MVP Build Plan](docs/06-MVP-Build-Plan.md)
- [Course Builder Plan](docs/08-Course-Builder-Plan.md)
- [Analytics Taxonomy](docs/09-Analytics-Taxonomy.md)
- [Security Checklist](docs/10-Security-Privacy-Checklist.md)

---

## Deployment

### Backend (Railway)

1. Connect GitHub repository to Railway
2. Set environment variables
3. Deploy automatically on push to main

### Mobile (Expo EAS)

1. Configure `eas.json` with build profiles
2. Run `eas build --platform android`
3. Download APK for distribution

---

## Contributing

1. Create feature branch from `develop`
2. Make changes with tests
3. Submit PR for review

---

## License

Proprietary - All rights reserved

---

## Support

For questions or issues, contact the development team.
