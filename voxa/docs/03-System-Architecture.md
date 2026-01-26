# Voxa - System Architecture

**Version**: 1.0
**Date**: January 2026

---

## 1. Architecture Overview

Voxa uses a hybrid architecture combining Supabase (managed backend services) with a custom FastAPI microservice for ML/audio processing.

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              CLIENTS                                     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│    ┌──────────────────┐         ┌──────────────────┐                   │
│    │   Mobile App     │         │  Instructor Web  │                   │
│    │  (React Native)  │         │    (Optional)    │                   │
│    │   Android/iOS    │         │   React/Next.js  │                   │
│    └────────┬─────────┘         └────────┬─────────┘                   │
│             │                            │                              │
└─────────────┼────────────────────────────┼──────────────────────────────┘
              │                            │
              ▼                            ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           API GATEWAY                                    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│                        Supabase Edge Functions                          │
│                    (Rate limiting, Auth validation)                     │
│                                                                         │
└──────────────┬──────────────────────────────────────┬───────────────────┘
               │                                      │
               ▼                                      ▼
┌──────────────────────────────────┐   ┌──────────────────────────────────┐
│         SUPABASE CLOUD           │   │      FASTAPI SERVICE             │
│         (Core Backend)           │   │      (ML/Audio Processing)       │
├──────────────────────────────────┤   ├──────────────────────────────────┤
│                                  │   │                                  │
│  ┌────────────────────────────┐  │   │  ┌────────────────────────────┐  │
│  │     Supabase Auth          │  │   │  │   Audio Processing         │  │
│  │   - Email OTP              │  │   │  │   - Whisper ASR            │  │
│  │   - Phone OTP (future)     │  │   │  │   - Phoneme extraction     │  │
│  │   - JWT tokens             │  │   │  │   - Scoring algorithms     │  │
│  │   - Role-based access      │  │   │  └────────────────────────────┘  │
│  └────────────────────────────┘  │   │                                  │
│                                  │   │  ┌────────────────────────────┐  │
│  ┌────────────────────────────┐  │   │  │   Pronunciation Engine     │  │
│  │     PostgreSQL             │  │   │  │   - Error detection        │  │
│  │   - All application data   │  │   │  │   - Feedback generation    │  │
│  │   - RLS policies           │  │   │  │   - Progress scoring       │  │
│  │   - Full-text search       │  │   │  └────────────────────────────┘  │
│  └────────────────────────────┘  │   │                                  │
│                                  │   │  ┌────────────────────────────┐  │
│  ┌────────────────────────────┐  │   │  │   Background Jobs          │  │
│  │     Supabase Storage       │  │   │  │   - Batch processing       │  │
│  │   - Audio recordings       │  │   │  │   - SRS calculations       │  │
│  │   - Video recordings       │  │   │  │   - Analytics aggregation  │  │
│  │   - Course assets          │  │   │  └────────────────────────────┘  │
│  │   - User uploads           │  │   │                                  │
│  └────────────────────────────┘  │   └──────────────────────────────────┘
│                                  │                   │
│  ┌────────────────────────────┐  │                   │
│  │     Supabase Realtime      │  │                   │
│  │   - Chat messages          │  │                   │
│  │   - Notifications          │  │                   │
│  │   - Presence (online)      │  │                   │
│  └────────────────────────────┘  │                   │
│                                  │                   │
└──────────────────────────────────┘                   │
               │                                       │
               └───────────────────┬───────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        EXTERNAL SERVICES                                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐            │
│  │   Jitsi Meet   │  │   OpenAI       │  │   Push         │            │
│  │   (Video)      │  │   Whisper API  │  │   Notifications│            │
│  │                │  │   (or self-    │  │   (Expo/FCM)   │            │
│  │                │  │    hosted)     │  │                │            │
│  └────────────────┘  └────────────────┘  └────────────────┘            │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Component Details

### 2.1 Mobile App (React Native + Expo)

**Technology**: React Native with Expo development builds

**Key Libraries**:
- `expo-av`: Audio recording and playback
- `expo-camera`: Video recording for Interview Mirror
- `expo-file-system`: Local file management
- `expo-notifications`: Push notifications
- `@supabase/supabase-js`: Supabase client
- `react-native-reanimated`: Animations
- `i18next`: Internationalization (EN/AR)
- `react-native-webview`: Jitsi Meet integration

**Responsibilities**:
- User interface and navigation
- Audio/video recording (local)
- Offline lesson caching
- Local scoring (basic heuristics)
- Real-time chat via Supabase
- Push notification handling

**Offline Capabilities**:
- Downloaded lessons stored in local SQLite/AsyncStorage
- Audio recordings queued for upload
- Progress synced when online
- SRS reviews available offline

### 2.2 Supabase Cloud

#### 2.2.1 Authentication
- Email OTP (magic link) - primary
- Phone OTP - future (Twilio integration)
- JWT tokens with custom claims (role, user_id)
- Session management
- Role-based access (learner, instructor, admin)

#### 2.2.2 PostgreSQL Database
- All application data
- Row Level Security (RLS) for data isolation
- Full-text search for content
- JSONB for flexible schemas (lesson content)
- Triggers for computed fields

#### 2.2.3 Storage
- **Buckets**:
  - `audio-recordings`: User pronunciation recordings
  - `video-recordings`: Interview mirror recordings
  - `course-assets`: Images, lesson audio, PDFs
  - `user-uploads`: Mission evidence, profile photos
  - `exports`: Generated reports, progress exports

- **Access Control**:
  - Signed URLs for private content
  - Public URLs for shared assets
  - Retention policies per bucket

#### 2.2.4 Realtime
- Chat message subscriptions
- Online presence tracking
- Notification delivery
- Progress sync across devices

#### 2.2.5 Edge Functions
- Custom authentication logic
- Webhook handlers
- Rate limiting
- Request validation

### 2.3 FastAPI Service (ML/Audio Processing)

**Technology**: Python 3.11+ with FastAPI

**Deployment**: Railway (Docker container)

**Key Libraries**:
- `whisper` or `openai-whisper`: Speech recognition
- `librosa`: Audio analysis
- `numpy`, `scipy`: Signal processing
- `pydub`: Audio format conversion
- `fastapi`: Web framework
- `celery` + `redis`: Background job queue (future)

**Responsibilities**:
- Audio transcription (ASR)
- Phoneme extraction and alignment
- Pronunciation scoring
- Error pattern detection
- Feedback generation
- Batch processing jobs

**Endpoints**:
```
POST /audio/transcribe      - Transcribe audio file
POST /audio/score           - Score pronunciation
POST /audio/analyze         - Full analysis with feedback
GET  /phonemes/{user_id}    - Get phoneme mastery data
POST /srs/calculate         - Calculate next review times
```

### 2.4 External Services

#### 2.4.1 Jitsi Meet
- Free, self-hosted option available
- Integration via WebView or deep link
- Room creation via API
- No user data stored on Jitsi

#### 2.4.2 Whisper API (OpenAI or Self-Hosted)
- Speech-to-text transcription
- Word-level timestamps
- Confidence scores
- Multi-language support

#### 2.4.3 Push Notifications
- Expo Push Notifications (development)
- Firebase Cloud Messaging (production Android)
- APNs (production iOS)

---

## 3. Data Flows

### 3.1 Authentication Flow

```
┌──────────┐      ┌──────────────┐      ┌──────────────┐
│  Mobile  │      │   Supabase   │      │   Database   │
│   App    │      │     Auth     │      │  (Postgres)  │
└────┬─────┘      └──────┬───────┘      └──────┬───────┘
     │                   │                     │
     │  1. Request OTP   │                     │
     │  (email)          │                     │
     │──────────────────>│                     │
     │                   │                     │
     │                   │  2. Send OTP email  │
     │                   │────────────────────>│
     │                   │                     │
     │  3. Enter OTP     │                     │
     │──────────────────>│                     │
     │                   │                     │
     │                   │  4. Verify OTP      │
     │                   │────────────────────>│
     │                   │                     │
     │                   │  5. Create session  │
     │                   │<────────────────────│
     │                   │                     │
     │  6. Return JWT    │                     │
     │<──────────────────│                     │
     │                   │                     │
     │  7. Store token   │                     │
     │  (secure storage) │                     │
     │                   │                     │
```

### 3.2 Pronunciation Recording & Scoring Flow

```
┌──────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  Mobile  │    │   Supabase   │    │   FastAPI    │    │   Whisper    │
│   App    │    │   Storage    │    │   Service    │    │     API      │
└────┬─────┘    └──────┬───────┘    └──────┬───────┘    └──────┬───────┘
     │                 │                   │                   │
     │  1. Record audio (local)            │                   │
     │                 │                   │                   │
     │  2. Upload to   │                   │                   │
     │     storage     │                   │                   │
     │────────────────>│                   │                   │
     │                 │                   │                   │
     │  3. Get signed URL                  │                   │
     │<────────────────│                   │                   │
     │                 │                   │                   │
     │  4. Request scoring                 │                   │
     │─────────────────────────────────────>                   │
     │                 │                   │                   │
     │                 │  5. Download      │                   │
     │                 │     audio         │                   │
     │                 │<──────────────────│                   │
     │                 │                   │                   │
     │                 │                   │  6. Transcribe    │
     │                 │                   │─────────────────>│
     │                 │                   │                   │
     │                 │                   │  7. Transcript +  │
     │                 │                   │     timestamps    │
     │                 │                   │<─────────────────│
     │                 │                   │                   │
     │                 │  8. Score + analyze phonemes          │
     │                 │                   │                   │
     │                 │  9. Store results │                   │
     │                 │<──────────────────│                   │
     │                 │                   │                   │
     │  10. Return feedback                │                   │
     │<─────────────────────────────────────                   │
     │                 │                   │                   │
     │  11. Display to user                │                   │
     │                 │                   │                   │
```

### 3.3 Chat Message Flow (Real-time)

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Learner    │    │   Supabase   │    │   Supabase   │    │  Instructor  │
│    App       │    │   Database   │    │   Realtime   │    │     App      │
└──────┬───────┘    └──────┬───────┘    └──────┬───────┘    └──────┬───────┘
       │                   │                   │                   │
       │  1. Subscribe to  │                   │                   │
       │     thread        │                   │                   │
       │───────────────────────────────────────>                   │
       │                   │                   │                   │
       │                   │                   │  2. Subscribe to  │
       │                   │                   │     thread        │
       │                   │                   │<──────────────────│
       │                   │                   │                   │
       │  3. Send message  │                   │                   │
       │──────────────────>│                   │                   │
       │                   │                   │                   │
       │                   │  4. Insert +      │                   │
       │                   │     broadcast     │                   │
       │                   │──────────────────>│                   │
       │                   │                   │                   │
       │                   │                   │  5. Push to       │
       │                   │                   │     instructor    │
       │                   │                   │──────────────────>│
       │                   │                   │                   │
       │                   │                   │  6. Instructor    │
       │                   │                   │     sees message  │
       │                   │                   │                   │
```

### 3.4 Lesson Delivery Flow

```
┌──────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  Mobile  │    │   Supabase   │    │   Supabase   │    │    Local     │
│   App    │    │   Database   │    │   Storage    │    │    Cache     │
└────┬─────┘    └──────┬───────┘    └──────┬───────┘    └──────┬───────┘
     │                 │                   │                   │
     │  1. Fetch course structure          │                   │
     │────────────────>│                   │                   │
     │                 │                   │                   │
     │  2. Return sessions, units          │                   │
     │<────────────────│                   │                   │
     │                 │                   │                   │
     │  3. Fetch unit content              │                   │
     │────────────────>│                   │                   │
     │                 │                   │                   │
     │  4. Return content (JSONB)          │                   │
     │<────────────────│                   │                   │
     │                 │                   │                   │
     │  5. Fetch media assets              │                   │
     │─────────────────────────────────────>                   │
     │                 │                   │                   │
     │  6. Return audio/images             │                   │
     │<─────────────────────────────────────                   │
     │                 │                   │                   │
     │  7. Cache for offline               │                   │
     │─────────────────────────────────────────────────────────>
     │                 │                   │                   │
     │  8. Render lesson                   │                   │
     │                 │                   │                   │
```

### 3.5 Voice Call Booking Flow

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Learner    │    │   Supabase   │    │   Jitsi      │    │  Instructor  │
│    App       │    │   Database   │    │   Meet       │    │     App      │
└──────┬───────┘    └──────┬───────┘    └──────┬───────┘    └──────┬───────┘
       │                   │                   │                   │
       │  1. Fetch available slots             │                   │
       │──────────────────>│                   │                   │
       │                   │                   │                   │
       │  2. Return availability               │                   │
       │<──────────────────│                   │                   │
       │                   │                   │                   │
       │  3. Book slot     │                   │                   │
       │──────────────────>│                   │                   │
       │                   │                   │                   │
       │                   │  4. Generate Jitsi room               │
       │                   │──────────────────>│                   │
       │                   │                   │                   │
       │                   │  5. Room URL      │                   │
       │                   │<──────────────────│                   │
       │                   │                   │                   │
       │  6. Confirmation + │                   │                   │
       │     room URL      │                   │                   │
       │<──────────────────│                   │                   │
       │                   │                   │                   │
       │                   │  7. Notify instructor                 │
       │                   │──────────────────────────────────────>│
       │                   │                   │                   │
       │  ... at scheduled time ...            │                   │
       │                   │                   │                   │
       │  8. Join call     │                   │                   │
       │───────────────────────────────────────>                   │
       │                   │                   │                   │
       │                   │                   │  9. Instructor    │
       │                   │                   │     joins         │
       │                   │                   │<──────────────────│
       │                   │                   │                   │
```

---

## 4. Audio/Video Processing Pipeline

### 4.1 Audio Processing Stages

```
┌─────────────────────────────────────────────────────────────────────────┐
│                     AUDIO PROCESSING PIPELINE                           │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Stage 1: CAPTURE                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  - Record on device (16kHz, mono, WAV/M4A)                      │   │
│  │  - Apply noise reduction (optional, client-side)                │   │
│  │  - Compress for upload (opus/aac)                               │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                              │                                          │
│                              ▼                                          │
│  Stage 2: UPLOAD & STORAGE                                              │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  - Upload to Supabase Storage (signed URL)                      │   │
│  │  - Store metadata in database (user, prompt, timestamp)         │   │
│  │  - Queue for processing                                         │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                              │                                          │
│                              ▼                                          │
│  Stage 3: TRANSCRIPTION (ASR)                                           │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  - Whisper API / self-hosted Whisper                            │   │
│  │  - Output: transcript, word timestamps, confidence              │   │
│  │  - Language detection (ensure English)                          │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                              │                                          │
│                              ▼                                          │
│  Stage 4: PHONEME ANALYSIS (MVP: Heuristic)                            │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  MVP:                                                           │   │
│  │  - Compare transcript to expected text                          │   │
│  │  - Identify substitutions (e.g., "free" instead of "three")    │   │
│  │  - Rule-based error detection for Arabic-native patterns        │   │
│  │                                                                 │   │
│  │  V2 (Future):                                                   │   │
│  │  - Forced phoneme alignment (Montreal Forced Aligner)           │   │
│  │  - Formant analysis for vowels                                  │   │
│  │  - Voice onset time for p/b, t/d distinctions                   │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                              │                                          │
│                              ▼                                          │
│  Stage 5: SCORING                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  - Overall accuracy score (0-100)                               │   │
│  │  - Per-phoneme scores                                           │   │
│  │  - Fluency score (pace, pauses)                                 │   │
│  │  - Confidence metrics                                           │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                              │                                          │
│                              ▼                                          │
│  Stage 6: FEEDBACK GENERATION                                           │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  - Identify top 1-2 errors to fix                               │   │
│  │  - Generate actionable feedback (mouth position, voicing)       │   │
│  │  - Suggest specific drills                                      │   │
│  │  - Positive reinforcement for improvements                      │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                              │                                          │
│                              ▼                                          │
│  Stage 7: STORAGE & UPDATE                                              │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  - Store results in database                                    │   │
│  │  - Update phoneme mastery scores                                │   │
│  │  - Update SRS scheduling                                        │   │
│  │  - Trigger achievement checks                                   │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Arabic-Native Error Detection Rules (MVP)

```python
# Heuristic rules for common Arabic-native English errors

ERROR_PATTERNS = {
    # P/B confusion (Arabic has /b/ but not /p/)
    "p_b": {
        "pattern": r"\b(b)arking\b",  # Expected "parking"
        "expected": "parking",
        "feedback": "Push more air for /p/. Your lips should 'pop' open."
    },

    # V/F confusion (Arabic lacks /v/)
    "v_f": {
        "pattern": r"\b(f)ery\b",  # Expected "very"
        "expected": "very",
        "feedback": "For /v/, vibrate your vocal cords while biting your lower lip."
    },

    # TH (voiced) → D/Z
    "th_voiced": {
        "pattern": r"\b(d)is\b|\b(z)is\b",  # Expected "this"
        "expected": "this",
        "feedback": "Put your tongue between your teeth for 'th'. Feel the vibration."
    },

    # TH (voiceless) → S/T
    "th_voiceless": {
        "pattern": r"\b(s)ree\b|\b(t)ree\b",  # Expected "three"
        "expected": "three",
        "feedback": "Tongue between teeth, blow air gently. No vibration for this 'th'."
    },

    # Short I vs Long EE
    "i_ee": {
        "pattern": r"\bsh(ee)p\b",  # When expected "ship"
        "expected": "ship",
        "feedback": "Keep the /i/ short and relaxed. Don't stretch to 'ee'."
    },
}
```

### 4.3 Video Processing (Interview Mirror)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                     VIDEO PROCESSING (LOCAL-FIRST)                      │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ON-DEVICE PROCESSING:                                                  │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  1. Record video (front camera) + audio                         │   │
│  │  2. Save to local storage                                       │   │
│  │  3. Extract audio track                                         │   │
│  │  4. Basic analysis:                                             │   │
│  │     - Duration                                                  │   │
│  │     - Silence detection (long pauses)                           │   │
│  │     - Filler word count (basic, using transcription)            │   │
│  │  5. Display immediate feedback                                  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                              │                                          │
│                              ▼                                          │
│  OPTIONAL CLOUD PROCESSING (User Consent Required):                     │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  1. User chooses to upload for instructor review                │   │
│  │  2. Upload video to storage (encrypted)                         │   │
│  │  3. Run full pronunciation analysis on audio                    │   │
│  │  4. Instructor can view and comment                             │   │
│  │  5. Retention policy: delete after 30 days or on request        │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 5. Scoring Algorithm Details

### 5.1 Overall Pronunciation Score

```
OVERALL_SCORE = (
    ACCURACY_WEIGHT * accuracy_score +
    FLUENCY_WEIGHT * fluency_score +
    COMPLETENESS_WEIGHT * completeness_score
)

Where:
- ACCURACY_WEIGHT = 0.5
- FLUENCY_WEIGHT = 0.3
- COMPLETENESS_WEIGHT = 0.2

accuracy_score = (correct_words / total_words) * 100
fluency_score = pace_score * (1 - pause_penalty) * (1 - hesitation_penalty)
completeness_score = (words_spoken / words_expected) * 100
```

### 5.2 Phoneme Mastery Score

```
For each phoneme p:
  mastery[p] = EMA(recent_scores, alpha=0.3)

  Where EMA = Exponential Moving Average

  recent_scores = last 10 attempts for phoneme p

  Mastery Levels:
    0-40:   Struggling (Red)
    41-70:  Improving (Yellow)
    71-100: Mastered (Green)
```

### 5.3 SRS Scheduling

```
Based on SM-2 algorithm:

After each review:
  if score >= 80%:
    interval = interval * ease_factor
    ease_factor = max(1.3, ease_factor + 0.1)
  elif score >= 60%:
    interval = interval  # Same interval
  else:
    interval = 1 day  # Reset
    ease_factor = max(1.3, ease_factor - 0.2)

next_review = now + interval
```

---

## 6. Security Architecture

### 6.1 Authentication & Authorization

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          AUTH ARCHITECTURE                              │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────┐     ┌─────────────┐     ┌─────────────┐              │
│  │   Learner   │     │ Instructor  │     │    Admin    │              │
│  └──────┬──────┘     └──────┬──────┘     └──────┬──────┘              │
│         │                   │                   │                      │
│         ▼                   ▼                   ▼                      │
│  ┌─────────────────────────────────────────────────────────────────┐  │
│  │                     Supabase Auth                               │  │
│  │                                                                 │  │
│  │  - Email OTP verification                                       │  │
│  │  - JWT token generation                                         │  │
│  │  - Custom claims: { role, user_id, organization_id }           │  │
│  │  - Token refresh mechanism                                      │  │
│  └─────────────────────────────────────────────────────────────────┘  │
│                              │                                         │
│                              ▼                                         │
│  ┌─────────────────────────────────────────────────────────────────┐  │
│  │                  Row Level Security (RLS)                       │  │
│  │                                                                 │  │
│  │  LEARNER:                                                       │  │
│  │  - Can read/write own profile                                   │  │
│  │  - Can read assigned courses                                    │  │
│  │  - Can read/write own attempts, recordings                      │  │
│  │  - Can read/write own chat messages                             │  │
│  │                                                                 │  │
│  │  INSTRUCTOR:                                                    │  │
│  │  - All learner permissions                                      │  │
│  │  - Can read all assigned learners' data                         │  │
│  │  - Can write feedback, scores                                   │  │
│  │  - Can manage courses (CRUD)                                    │  │
│  │  - Can broadcast messages                                       │  │
│  │                                                                 │  │
│  │  ADMIN:                                                         │  │
│  │  - All instructor permissions                                   │  │
│  │  - Can manage users (CRUD)                                      │  │
│  │  - Can manage instructors                                       │  │
│  │  - Full read access to all data                                 │  │
│  │  - System configuration access                                  │  │
│  └─────────────────────────────────────────────────────────────────┘  │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 6.2 Data Encryption

| Data Type | At Rest | In Transit | Notes |
|-----------|---------|------------|-------|
| User credentials | Supabase managed (bcrypt) | TLS 1.3 | Never stored in app |
| Audio recordings | AES-256 (Supabase) | TLS 1.3 | Signed URLs |
| Video recordings | AES-256 (Supabase) | TLS 1.3 | User consent required |
| Chat messages | AES-256 (Supabase) | TLS 1.3 + Realtime WSS | |
| JWT tokens | N/A | TLS 1.3 | Secure storage on device |
| Local cache | Device encryption | N/A | Uses device secure storage |

### 6.3 API Security

- All endpoints require valid JWT
- Rate limiting: 100 requests/minute per user
- Input validation on all endpoints
- SQL injection prevention (parameterized queries)
- CORS restricted to app domains
- Request signing for sensitive operations

---

## 7. Scalability Considerations

### 7.1 Current Architecture Limits

| Component | Free Tier Limit | Upgrade Path |
|-----------|-----------------|--------------|
| Supabase DB | 500MB | Pro: 8GB+ |
| Supabase Storage | 1GB | Pro: 100GB+ |
| Supabase Bandwidth | 2GB/month | Pro: 250GB+ |
| Railway (FastAPI) | $5 free credit | Pay-as-you-go |
| Whisper API | Pay-per-use | Self-hosted option |

### 7.2 Scaling Strategy

**Phase 1 (0-100 users)**: Current architecture, free tiers

**Phase 2 (100-1000 users)**:
- Upgrade Supabase to Pro
- Add Redis caching for FastAPI
- Implement audio processing queue

**Phase 3 (1000+ users)**:
- Self-hosted Whisper for cost control
- CDN for static assets
- Database read replicas
- Horizontal scaling for FastAPI

---

## 8. Monitoring & Observability

### 8.1 Logging
- Supabase: Built-in logging dashboard
- FastAPI: Structured JSON logs → Railway logs
- Mobile: Crash reporting (Sentry/Crashlytics)

### 8.2 Metrics
- API latency (p50, p95, p99)
- Error rates by endpoint
- Audio processing queue depth
- User engagement metrics

### 8.3 Alerting
- Error rate spikes
- API latency degradation
- Storage approaching limits
- Failed authentication attempts

---

## 9. Disaster Recovery

### 9.1 Backup Strategy
- Supabase: Automatic daily backups (Pro plan)
- Point-in-time recovery available
- Audio/video: S3 versioning enabled

### 9.2 Recovery Procedures
- Database: Restore from Supabase dashboard
- Storage: S3 versioned object recovery
- Configuration: Infrastructure as code (future)

### 9.3 RPO/RTO Targets
- RPO (Recovery Point Objective): 24 hours
- RTO (Recovery Time Objective): 4 hours
