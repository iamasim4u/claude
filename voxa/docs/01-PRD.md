# Voxa - Product Requirements Document (PRD)

**Version**: 1.0
**Date**: January 2026
**Product**: Voxa - Human-Coached English & Career Accelerator for Arabic Speakers

---

## 1. Executive Summary

Voxa is a mobile-first English language and career accelerator designed specifically for Arabic-native speakers (Saudi/GCC focus) starting from absolute zero (A0). Unlike gamified language apps like Duolingo, Voxa delivers **real outcomes**: learners progress from complete beginners to interview-ready professionals through a pronunciation-first methodology, real-world missions, and direct human coaching.

**Tagline**: *"From zero to interview-ready. A voice that gets hired."*

---

## 2. Product Positioning

### 2.1 Category Creation
**"Human-Coached Pronunciation + Job Readiness English for Arabic Natives"**

We're not competing in the crowded "language learning app" space. We're creating a new category that combines:
- Phoneme-aware pronunciation engine for Arabic speakers
- Real-world workplace missions with evidence-based progression
- Interview mirror training (audio/video self-recording)
- Human instructor moat (chat + voice sessions)
- Creator/instructor content pipeline that scales course creation

### 2.2 Why Not Duolingo?
| Duolingo | Voxa |
|----------|------|
| Gamification-first, streaks matter more than outcomes | Outcomes-first: interview-ready or workplace-functional |
| Generic content for all L1 backgrounds | Arabic-native error model: p/b, v/f, th sounds, stress patterns |
| No human touch | Direct instructor access: chat + voice calls |
| Abstract progression (XP, levels) | Real-world missions: send a WhatsApp, schedule a meeting |
| Reading/writing focus | Pronunciation-first: speak before you write |
| One-size-fits-all | Designed for Saudi/GCC women, cultural appropriateness |

### 2.3 Unique Value Proposition
1. **Pronunciation Engine with Arabic-Native Error Model**: Identifies and remediates specific phoneme challenges (p/b confusion, v/f, th/s, stress patterns)
2. **Human Moat**: Real instructor access—not a chatbot, not AI-only
3. **Real-World Missions**: Evidence-based progression with instructor verification
4. **Interview Mirror**: Record yourself, see your progress, get coaching
5. **Course Builder**: Instructors can scale content creation without developers

---

## 3. Target Users

### 3.1 Primary Persona: "Noor"
- **Demographics**: Saudi woman, 22-35 years old, smartphone-native (Android)
- **English Level**: True A0 (absolute beginner, knows ~10 English words)
- **Goals**: Get a job, communicate professionally, gain confidence
- **Constraints**:
  - Low confidence in speaking
  - Limited time (homemaker, job seeker, or part-time worker)
  - Needs practical outcomes fast
  - WhatsApp-familiar, expects simple UX
- **Pain Points**:
  - Embarrassed to speak English
  - Previous apps were boring or too hard
  - No one to practice with
  - Doesn't know how to pronounce words correctly

### 3.2 Secondary Persona: "Fatima"
- **Demographics**: Saudi woman, 28-40, looking to advance career
- **English Level**: A1-A2 (basic, but stuck)
- **Goals**: Interview prep, professional communication, entrepreneurship basics
- **Constraints**: Already working, needs flexible learning schedule

### 3.3 Instructor Persona: "The Coach"
- **Role**: English instructor (speaks English only)
- **Needs**:
  - Dashboard to track learner progress
  - Tools to create and manage course content
  - Chat and call functionality with learners
  - Ability to review recordings and provide feedback
- **Constraint**: Cannot explain in Arabic—app must handle L1 scaffolding

---

## 4. Core Product Loops

### 4.1 Daily Learning Loop (10-15 minutes)
```
Open App → See Daily Plan → Complete Lesson → Record Pronunciation
→ Get Feedback → Earn Progress → See Streak → Close App
```

### 4.2 Weekly Mission Loop
```
Receive Mission → Complete Real-World Task → Submit Evidence
→ Instructor Reviews → Pass/Retry → Unlock Next Unit
```

### 4.3 Progress & Mastery Loop
```
Take Phoneme Drill → Get Scored → See Heatmap Update
→ Weakness Identified → Auto-Assigned Remediation → Mastery Grows
```

### 4.4 Human Connection Loop
```
Have Question → Chat with Instructor → Get Response
→ Book Voice Session (if needed) → Build Relationship → Stay Motivated
```

---

## 5. Core Features (V1)

### 5.1 Learning Path (A0 → A2+/Interview-Ready)

#### 5.1.1 A0 Foundations
- Phonetics introduction with mouth-shape cues
- Minimal pairs training: p/b, v/f, th/s, th/z, i/ee
- Stress pattern awareness
- Basic vocabulary with visual + Arabic meaning + transliteration
- TPR (Total Physical Response) methodology: visuals, gestures, modeling

#### 5.1.2 Listening & Comprehension
- Discrimination exercises (which word did you hear?)
- Comprehension passages (graded by level)
- Speed control (0.5x, 0.75x, 1x)

#### 5.1.3 Speaking
- Guided dialogues (listen → repeat)
- Role-play scenarios
- Timed speaking challenges
- Shadowing mode (speak along with native speaker)

#### 5.1.4 Reading Aloud
- Graded texts appropriate to level
- User records themselves reading
- Scoring + coaching feedback
- Progress tracking over time

#### 5.1.5 Writing
- Professional WhatsApp messages
- Simple email templates
- Form filling (name, email, phone)
- Structured templates with fill-in-the-blank

#### 5.1.6 Interview Modules
- Question bank with common interview questions
- Structured answer templates (STAR method simplified)
- Recording practice with self-review
- Before/after progress comparison

#### 5.1.7 Personality Development
- Confidence micro-lessons
- Voice clarity exercises
- Professional tone guidance
- Small talk practice
- Body language tips (video-based)
- Professional etiquette for workplace

### 5.2 Pronunciation Engine

#### 5.2.1 Arabic-Native Error Model
Target phonemes and patterns:
- **p/b confusion**: "parking" vs "barking"
- **v/f confusion**: "very" vs "ferry"
- **th (voiced)**: "this", "that", "the"
- **th (voiceless)**: "think", "three", "thank"
- **Short i vs. long ee**: "ship" vs "sheep"
- **Stress patterns**: word stress, sentence rhythm
- **Consonant clusters**: "str-", "spl-", "-nts"

#### 5.2.2 Implementation Stages
| Stage | Features | Technology |
|-------|----------|------------|
| MVP | Audio capture, basic ASR, confidence scoring, heuristic feedback | Whisper API, rule-based |
| V2 | Phoneme alignment, formant analysis, voicing detection | Open-source forced alignment |
| V3 | Fine-tuned Arabic-native error model, personalized feedback | Custom ML model |

#### 5.2.3 Pronunciation Gym
- Daily drills (5-10 minutes)
- Minimal pair exercises
- Shadowing mode with slow playback
- Mouth-shape cue animations (simple)

#### 5.2.4 Phoneme Heatmap Dashboard
- Visual representation of mastery per sound
- Color-coded: red (struggling) → yellow (improving) → green (mastered)
- Tap to drill specific sounds

#### 5.2.5 Weekly Phoneme Exams
- Assessment of progress
- Remediation path generation
- Certificates for mastery

### 5.3 Interview Mirror Mode

#### 5.3.1 Features
- Record audio + video answers to interview questions
- Local recording (privacy-safe, no streaming)
- Playback with self-review
- Optional upload for instructor feedback

#### 5.3.2 Scoring Rubric
- Clarity (pronunciation, articulation)
- Structure (organized answer, logical flow)
- Confidence (pace, hesitation markers)
- Filler words (um, uh, like)
- Eye contact (if video enabled)

#### 5.3.3 Progress Timeline
- "Before/after" comparison view
- Weekly progress snapshots
- Instructor coaching notes attached

### 5.4 Real-World Missions

#### 5.4.1 Mission Types
- Send a professional WhatsApp message
- Schedule a meeting (simulated)
- Handle a customer request
- Introduce yourself (audio recording)
- Answer an interview question
- Write a simple email

#### 5.4.2 Evidence Submission
- Text input (for messages/emails)
- Audio recording (for spoken tasks)
- Screenshot upload (for real-world completion)

#### 5.4.3 Instructor Verification
- Rubric-based scoring
- Pass/retry feedback
- Comments and tips

#### 5.4.4 Progression Gates
- Must pass key missions to unlock next units
- Prevents progression without demonstrated competence

### 5.5 Instructor Access (Human Moat)

#### 5.5.1 In-App Chat
- 1:1 messaging with instructor
- Office hours visibility
- Response time expectations displayed
- Rich media support (voice notes, images)

#### 5.5.2 Voice Sessions
- Book available time slots
- Jitsi Meet integration (free, secure)
- Session notes and follow-ups
- Recording option (with consent)

#### 5.5.3 Broadcast & Group
- Instructor announcements
- Optional group Q&A room
- Scheduled live sessions

#### 5.5.4 Moderation
- Report functionality
- Mute/block capabilities
- Rate limiting
- Abuse detection

### 5.6 Course Library & Content Engine

#### 5.6.1 Course Structure
```
Course
├── Module 1
│   ├── Session 1
│   │   ├── Lesson (content, audio, visuals)
│   │   ├── Exercises
│   │   ├── Quiz
│   │   └── Mission
│   ├── Session 2
│   └── ...
├── Module 2
└── ...
```

#### 5.6.2 Session Components
- Lesson content (text + audio + visuals)
- Vocabulary with Arabic + transliteration
- Exercises (multiple types)
- Quiz with answer key
- Printable PDF (optional)

#### 5.6.3 Course Builder (Instructor Tool)
- Template-based session creation
- Visual CMS for editing
- Auto-generation of flashcards from vocabulary
- SRS schedule creation
- Preview before publish
- Versioning and drafts

### 5.7 Spaced Repetition & Mastery

#### 5.7.1 SRS Engine
- SM-2 algorithm (or similar) for vocab/phrases/sounds
- Configurable intervals
- Difficulty adjustment based on performance

#### 5.7.2 Weakness Recycling
- Automatically resurface struggled items
- Increased frequency for errors
- "Weakness of the Week" focus

#### 5.7.3 Daily Plan
- 10-15 minute recommended sessions
- "Fast wins" to build momentum
- Balance of new content + review

#### 5.7.4 Offline Mode
- Download lessons for offline use
- Queue submissions for later upload
- Sync when connection restored

### 5.8 Analytics & Dashboards

#### 5.8.1 Learner Dashboard
- Streak counter
- Mastery bars by skill (sounds, vocab, speaking, reading)
- Recent activity
- Upcoming missions
- Next recommended lesson

#### 5.8.2 Instructor Dashboard
- Learner list with progress indicators
- At-risk alerts (inactive, struggling)
- Common error patterns
- Recording review queue
- Mission submission queue
- Chat management

#### 5.8.3 Admin Dashboard
- User management
- Instructor management
- Course management
- Analytics overview
- System health

### 5.9 Localization & Accessibility

#### 5.9.1 Bilingual UI
- Full English/Arabic support
- Arabic RTL layout
- Language toggle

#### 5.9.2 Learner Support
- English content
- Arabic meaning (translation)
- Transliteration (Arabic script pronunciation of English)
- Classroom commands: [EN] [AR] [TR] format

#### 5.9.3 Accessibility
- Adjustable font sizes
- High contrast option
- Captions for all audio
- Screen reader support

#### 5.9.4 Cultural Appropriateness
- Imagery appropriate for Saudi female audience
- No inappropriate content
- Respectful of cultural norms

### 5.10 Security & Privacy

#### 5.10.1 Consent
- Clear consent for audio/video recording
- Retention period disclosure
- Right to delete/export data

#### 5.10.2 Data Protection
- Encryption at rest and in transit
- Secure storage (Supabase)
- OWASP mobile best practices

#### 5.10.3 Safety
- Abuse reporting
- Spam prevention
- Rate limiting
- Content moderation

#### 5.10.4 Role-Based Access
- Learner: own data only
- Instructor: assigned learners' data
- Admin: all data

---

## 6. Amazing Features (Differentiators)

### 6.1 Pronunciation Heatmap
Visual dashboard showing mastery level for each phoneme. Tap any sound to drill it. Watch your map turn from red to green over weeks.

### 6.2 Weekly Phoneme Exams
Structured assessments that test progress on target sounds. Generates personalized remediation paths.

### 6.3 Interview Mirror with Progress Reel
Record yourself answering interview questions. Watch your "before" vs "now" to see confidence growth. Share progress reel with instructor.

### 6.4 Real-World Missions with Evidence
Not fake exercises—actual tasks you submit proof of completing. Instructor verifies.

### 6.5 Arabic-Native Error Autopilot
System automatically identifies your L1-specific errors and assigns targeted drills without you asking.

### 6.6 Shadowing Mode + Slow Playback
Speak along with native speakers at 0.5x-1x speed. Mouth-cue animations show tongue/lip positioning.

### 6.7 Confidence Coach
Real-time alerts for pacing issues and filler words. "You said 'um' 12 times—try pausing instead."

### 6.8 Offline Lesson Packs
Download entire modules for offline learning. Perfect for commutes or areas with poor connectivity.

### 6.9 Course Builder Ingestion
Instructors upload session templates, system auto-generates app-ready lessons, flashcards, and quizzes.

### 6.10 Smart Reminders
AI-driven reminders based on your weakness patterns and optimal study times. "You haven't practiced /th/ in 3 days—quick drill?"

### 6.11 Voice Session Booking
Book 1:1 time with instructor directly in app. Calendar integration, reminders, Jitsi video call.

### 6.12 Prompt Coach (AI Safety Templates)
Safe templates for using AI tools (ChatGPT, etc.) for English practice—without sharing sensitive info.

---

## 7. Success Metrics

### 7.1 Learning Outcomes
| Metric | Target |
|--------|--------|
| A0→A1 progression | 80% of active users in 8 weeks |
| A1→A2 progression | 60% of active users in 16 weeks |
| Interview readiness score | 70%+ on rubric for completers |
| Pronunciation improvement | 30%+ on phoneme scores over 8 weeks |

### 7.2 Engagement
| Metric | Target |
|--------|--------|
| D1 retention | 60% |
| D7 retention | 40% |
| D30 retention | 25% |
| Weekly active rate | 50% of registered |
| Avg. session length | 12-18 minutes |
| Lessons completed/week | 5+ |

### 7.3 Human Moat
| Metric | Target |
|--------|--------|
| Chat response time | <4 hours (business hours) |
| Voice session booking rate | 20%+ of active users/month |
| NPS for instructor access | 50+ |

### 7.4 Business (Future)
| Metric | Target |
|--------|--------|
| Conversion (free→paid) | 5-10% |
| Monthly churn | <8% |
| LTV:CAC | 3:1+ |

---

## 8. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Pronunciation engine accuracy | High | Start with heuristics, iterate with user feedback, plan for ML upgrade |
| Instructor bandwidth | High | Course Builder to scale content; tiered response times; group features |
| Learner dropout | High | Missions create accountability; human connection increases motivation |
| Arabic RTL bugs | Medium | Thorough RTL testing; use proven i18n libraries |
| Cultural missteps | Medium | Saudi advisor review; user testing with target demographic |
| ASR API costs | Medium | Cache results; batch processing; move to self-hosted Whisper if needed |
| Privacy concerns (recordings) | High | Local processing default; clear consent; easy deletion |

---

## 9. Compliance Considerations

### 9.1 Data Privacy
- GDPR principles (even if not legally required)
- Clear privacy policy in Arabic and English
- Data retention policies
- Right to deletion
- Data export capability

### 9.2 Content Safety
- No user-generated public content (reduces moderation burden)
- Instructor-moderated submissions
- Abuse reporting

### 9.3 Accessibility
- WCAG 2.1 AA target
- Screen reader support
- Color contrast compliance

---

## 10. Out of Scope (V1)

- Social features (leaderboards, friends)
- AI tutoring chatbot (human-first approach)
- Desktop/web app (mobile-first)
- Languages other than English
- Enterprise/B2B features
- Marketplace for courses

---

## 11. Technical Decisions Summary

| Component | Choice | Rationale |
|-----------|--------|-----------|
| Mobile | React Native + Expo (dev builds) | Cross-platform, native modules for audio/video |
| Backend | FastAPI + Supabase | Python for ML/audio; Supabase for rapid development |
| Database | PostgreSQL (Supabase) | Robust, scalable, good tooling |
| Storage | Supabase Storage | Integrated, S3-compatible |
| Auth | Supabase Auth (Email OTP) | Free, built-in, phone OTP later |
| Realtime | Supabase Realtime | WebSocket for chat, built-in |
| Video Calls | Jitsi Meet | Free, secure, no infrastructure |
| Deployment | Supabase Cloud + Railway | Simple, low-cost, scalable |
| CI/CD | GitHub Actions | Industry standard, free for public repos |

---

## 12. Appendix

### 12.1 Glossary
- **A0**: Pre-beginner, no English knowledge
- **A1**: Beginner, basic phrases
- **A2**: Elementary, simple conversations
- **L1**: First language (Arabic for our users)
- **TPR**: Total Physical Response (teaching method)
- **SRS**: Spaced Repetition System
- **ASR**: Automatic Speech Recognition
- **RTL**: Right-to-Left (Arabic text direction)

### 12.2 References
- CEFR Framework
- Duolingo Research Papers
- Arabic-English Phoneme Comparison Studies
- Saudi Digital Literacy Reports
