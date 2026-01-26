# Voxa - MVP Build Plan

**Version**: 1.0
**Date**: January 2026

---

## Overview

This document outlines 10 milestones to build Voxa MVP. Each milestone has clear acceptance criteria and a demoable outcome.

**Day 1 Must-Haves** (from requirements):
1. Lessons + pronunciation recording
2. Instructor chat
3. Basic progress tracking
4. Course Builder (basic)

---

## Milestone 1: Project Foundation

### Objective
Set up the development environment, monorepo structure, and core infrastructure.

### Deliverables
- Monorepo with mobile (React Native/Expo) and backend (FastAPI) projects
- Supabase project configured (auth, database, storage)
- CI/CD pipeline (GitHub Actions)
- Development environment documentation

### Acceptance Criteria
- [ ] Can run mobile app in Expo dev client
- [ ] Can run FastAPI server locally
- [ ] Supabase connection verified
- [ ] Database migrations applied
- [ ] CI pipeline runs on push

### Demo
- Show mobile app running on device/emulator
- Show FastAPI Swagger docs
- Show Supabase dashboard with tables

---

## Milestone 2: Authentication & User Profile

### Objective
Implement email OTP authentication and user profile management.

### Deliverables
- Email OTP flow (request, verify)
- User profile creation on first login
- Profile editing (name, language preference)
- Secure token storage on mobile
- Role-based access (learner/instructor/admin)

### Acceptance Criteria
- [ ] User can request OTP via email
- [ ] User can verify OTP and receive JWT
- [ ] Profile auto-created on first login
- [ ] User can switch UI language (EN/AR)
- [ ] Token persists across app restarts
- [ ] Unauthorized users cannot access protected resources

### Demo
- Complete sign-up flow on device
- Show profile in Supabase dashboard
- Show language toggle working (EN/AR)

---

## Milestone 3: Localization & RTL Support

### Objective
Implement full bilingual support with Arabic RTL layout.

### Deliverables
- i18n setup with EN/AR translations
- RTL layout support
- Dynamic language switching
- Arabic typography configuration
- All UI strings externalized

### Acceptance Criteria
- [ ] App displays correctly in RTL mode
- [ ] All UI text available in both languages
- [ ] Language persists across sessions
- [ ] Mixed content (EN words in AR) displays correctly
- [ ] Tab bar and navigation mirror in RTL

### Demo
- Show app in Arabic mode with RTL layout
- Navigate through all screens in both languages
- Show mixed content handling

---

## Milestone 4: Course Structure & Lesson Player

### Objective
Build the content delivery system for courses, modules, sessions, and units.

### Deliverables
- Course listing screen
- Course detail with modules/sessions
- Session player with unit navigation
- Unit types: vocabulary, lesson content, dialogue
- Audio playback (native speaker recordings)
- Bilingual content display (word + Arabic + transliteration)

### Acceptance Criteria
- [ ] User can browse available courses
- [ ] User can view course structure
- [ ] User can start a session
- [ ] Units render correctly by type
- [ ] Audio plays with speed control
- [ ] Bilingual vocabulary displays correctly

### Demo
- Browse course library
- Enter a session
- Play through vocabulary cards with audio
- Show lesson content with visuals

---

## Milestone 5: Audio Recording & Basic Scoring

### Objective
Implement pronunciation recording, upload, and basic (MVP) scoring.

### Deliverables
- Audio recording component
- Recording upload to Supabase Storage
- Basic ASR transcription (Whisper)
- Heuristic pronunciation scoring
- Visual feedback display
- Recording playback

### Acceptance Criteria
- [ ] User can record audio in lesson
- [ ] Recording uploads successfully
- [ ] Transcription returns in <5 seconds
- [ ] Basic score displayed (0-100)
- [ ] User can replay their recording
- [ ] Feedback displayed in AR/EN

### Demo
- Record a word/phrase
- See transcription
- See score and feedback
- Play back recording

---

## Milestone 6: Pronunciation Gym & Phoneme Tracking

### Objective
Build the dedicated pronunciation practice area with phoneme mastery tracking.

### Deliverables
- Pronunciation Gym screen
- Phoneme heatmap visualization
- Minimal pairs exercises
- Daily drills
- Phoneme mastery storage
- Weakness detection

### Acceptance Criteria
- [ ] Heatmap shows all tracked phonemes
- [ ] Colors update based on mastery (red/yellow/green)
- [ ] User can tap phoneme to drill
- [ ] Minimal pairs exercise works
- [ ] Mastery persists across sessions
- [ ] System identifies weak phonemes

### Demo
- Show phoneme heatmap
- Complete a drill on weak sound
- See heatmap update
- View daily drill recommendation

---

## Milestone 7: Progress Tracking & Streaks

### Objective
Implement comprehensive progress tracking, daily activity logging, and streak system.

### Deliverables
- Home screen with progress cards
- Daily activity logging
- Streak tracking (current, longest)
- Session/course completion tracking
- Progress bars and statistics
- SRS engine (basic)

### Acceptance Criteria
- [ ] Home shows today's plan
- [ ] Streak counter updates daily
- [ ] Session progress persists
- [ ] Course completion percentage accurate
- [ ] User can see weekly progress chart
- [ ] SRS surfaces due reviews

### Demo
- Show home screen with stats
- Complete activity, see streak update
- View progress across sessions
- Show SRS review queue

---

## Milestone 8: Instructor Chat

### Objective
Build real-time chat between learners and instructors.

### Deliverables
- Chat thread creation (auto on assignment)
- Message sending/receiving
- Real-time updates (Supabase Realtime)
- Voice note support
- Message read receipts
- Unread badge

### Acceptance Criteria
- [ ] Chat thread exists between learner and instructor
- [ ] Messages send and display instantly
- [ ] Voice notes can be recorded and sent
- [ ] Read status shows correctly
- [ ] Unread count shows on tab
- [ ] Works offline (queued for send)

### Demo
- Send text message
- See real-time delivery
- Send voice note
- Show read receipts

---

## Milestone 9: Voice Call Booking

### Objective
Enable learners to book voice sessions with instructors.

### Deliverables
- Instructor availability management
- Calendar view for booking
- Slot selection and confirmation
- Jitsi room generation
- Call reminders (push notification)
- Post-call notes (instructor)

### Acceptance Criteria
- [ ] Instructor can set availability
- [ ] Learner sees available slots
- [ ] Learner can book a slot
- [ ] Jitsi room URL generated
- [ ] Both parties can join call
- [ ] Reminder sent before call

### Demo
- Set instructor availability
- Book a session as learner
- Generate and join Jitsi room
- Show booking in both dashboards

---

## Milestone 10: Course Builder (Basic)

### Objective
Enable instructors to create and manage course content through a simple interface.

### Deliverables
- Course creation/editing form
- Module and session management
- Unit editor (WYSIWYG-lite)
- Vocabulary entry form
- Content preview
- Publish workflow (draft → published)

### Acceptance Criteria
- [ ] Instructor can create new course
- [ ] Instructor can add modules/sessions
- [ ] Instructor can add vocabulary with audio
- [ ] Instructor can preview content
- [ ] Draft/publish status works
- [ ] Content appears in learner app

### Demo
- Create a new course
- Add a session with vocabulary
- Preview in app
- Publish and verify learner sees it

---

## Milestone 11: Missions & Submissions

### Objective
Implement real-world missions with evidence submission and instructor review.

### Deliverables
- Mission display in app
- Submission form (text, audio, image)
- Submission queue for instructor
- Review interface with rubric
- Pass/retry workflow
- Unlock gates on completion

### Acceptance Criteria
- [ ] Active mission shows on home screen
- [ ] User can submit text/audio/screenshot
- [ ] Instructor sees pending submissions
- [ ] Instructor can score and provide feedback
- [ ] User sees result and feedback
- [ ] Passing unlocks next content

### Demo
- View active mission
- Submit evidence (screenshot)
- Review as instructor
- See feedback as learner

---

## Milestone 12: Instructor Dashboard

### Objective
Build comprehensive instructor management interface.

### Deliverables
- Learner list with progress indicators
- At-risk learner alerts
- Individual learner detail view
- Recording review queue
- Submission queue
- Quick actions (broadcast, notes)

### Acceptance Criteria
- [ ] Dashboard shows all assigned learners
- [ ] Progress visible per learner
- [ ] At-risk alerts highlight inactive users
- [ ] Can click into learner detail
- [ ] Can review recordings with playback
- [ ] Can send broadcast message

### Demo
- View learner list
- See at-risk indicator
- Drill into learner detail
- Review a pronunciation recording
- Send broadcast announcement

---

## Post-MVP Milestones (V1.1+)

### Milestone 13: Interview Mirror
- Video recording
- Local analysis
- Optional upload for review
- Progress reel comparison

### Milestone 14: Offline Mode
- Lesson download
- Offline recording queue
- Sync on reconnect

### Milestone 15: Advanced Pronunciation Engine
- Phoneme alignment
- Formant analysis
- Custom ML model for Arabic speakers

### Milestone 16: Analytics Dashboard
- Learning outcome metrics
- Engagement analytics
- Instructor performance

### Milestone 17: Payment Integration
- Subscription management
- Course purchases
- RevenueCat integration

### Milestone 18: iOS Release
- iOS build configuration
- App Store submission
- TestFlight beta

---

## Milestone Dependencies

```
M1 ─────────────────────────────────────────────────────────────►
    │
    ├── M2 (Auth) ──┬── M3 (i18n) ──┬── M4 (Courses) ──┬── M5 (Recording)
    │               │               │                   │
    │               │               │                   └── M6 (Gym)
    │               │               │
    │               │               └── M7 (Progress)
    │               │
    │               └── M8 (Chat) ──── M9 (Calls)
    │
    └── M10 (Builder) ── M11 (Missions) ── M12 (Dashboard)
```

---

## Success Criteria for MVP Launch

### Technical
- [ ] Android APK distributable for beta testing
- [ ] Supabase production instance configured
- [ ] FastAPI deployed to Railway
- [ ] All Day 1 features functional

### Content
- [ ] At least one complete course (10+ sessions)
- [ ] 100+ vocabulary items
- [ ] 10+ phoneme drill sets
- [ ] 5+ missions

### Quality
- [ ] No critical bugs
- [ ] Load time < 3 seconds
- [ ] Audio recording works reliably
- [ ] Chat messages deliver < 2 seconds

### User Testing
- [ ] 5+ beta testers completed onboarding
- [ ] At least 3 completed one full session
- [ ] Feedback collected and prioritized

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Whisper API costs | Set up request caching; batch processing |
| Audio quality issues | Implement noise detection; user guidance |
| RTL bugs | Dedicated RTL testing phase |
| Chat reliability | Implement offline queue; retry logic |
| Content bottleneck | Course Builder early; templates ready |
