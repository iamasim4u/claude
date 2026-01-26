# Voxa - UX Architecture

**Version**: 1.0
**Date**: January 2026

---

## 1. Design Principles

### 1.1 Core Principles
1. **Clarity Over Cleverness**: Every screen should be immediately understandable, even with zero English
2. **Progress is Visible**: Users always know where they are and how far they've come
3. **Human Touch**: Instructor presence felt throughout—not buried in settings
4. **Forgiving Interface**: Easy to recover from mistakes; undo where possible
5. **Celebrate Small Wins**: Micro-celebrations for progress to build confidence

### 1.2 Cultural Considerations
- Imagery: Professional women in workplace settings; diverse but appropriate
- Colors: Warm, approachable palette; avoid stark/cold designs
- Language: Respectful, encouraging tone; avoid condescension
- Privacy: Recording indicators always visible; consent clear

### 1.3 RTL (Right-to-Left) Guidelines
- When Arabic is selected, entire layout mirrors
- Navigation elements flip (back arrow → left side)
- Text alignment follows language direction
- Numbers remain LTR even in RTL context
- Mixed content (English words in Arabic context) handled gracefully

---

## 2. Screen Map & Navigation

### 2.1 App Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                         VOXA APP                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    ONBOARDING FLOW                       │   │
│  │  Welcome → Language Select → Diagnostic → Goal Setting   │   │
│  │  → Instructor Intro → Permissions → Home                 │   │
│  └─────────────────────────────────────────────────────────┘   │
│                              │                                  │
│                              ▼                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    MAIN TAB BAR                          │   │
│  │                                                          │   │
│  │   🏠 Home    📚 Learn    🎤 Gym    💬 Chat    👤 Profile │   │
│  │                                                          │   │
│  └─────────────────────────────────────────────────────────┘   │
│       │           │          │         │          │            │
│       ▼           ▼          ▼         ▼          ▼            │
│   ┌───────┐  ┌─────────┐ ┌───────┐ ┌───────┐ ┌─────────┐      │
│   │ Home  │  │ Library │ │ Gym   │ │ Chat  │ │ Profile │      │
│   │Screen │  │ Screen  │ │Screen │ │Screen │ │ Screen  │      │
│   └───────┘  └─────────┘ └───────┘ └───────┘ └─────────┘      │
│       │           │          │         │          │            │
│       │      ┌────┴────┐     │    ┌────┴────┐     │            │
│       │      ▼         ▼     │    ▼         ▼     │            │
│       │  Course    Session   │  Thread   Booking  │            │
│       │  Detail    Player    │  View     Screen   │            │
│       │               │      │                    │            │
│       │          ┌────┴────┐ │                    │            │
│       │          ▼         ▼ │                    │            │
│       │      Lesson    Quiz  │                    │            │
│       │      Player    View  │                    │            │
│       │                      │                    │            │
│  ┌────┴──────────────────────┴────────────────────┴────┐       │
│  │                  MODAL SCREENS                       │       │
│  │  • Recording Modal    • Mission Submit               │       │
│  │  • Interview Mirror   • Phoneme Detail               │       │
│  │  • Settings           • Help/FAQ                     │       │
│  │  • Notifications      • Progress Report              │       │
│  └──────────────────────────────────────────────────────┘       │
│                                                                 │
│  ┌──────────────────────────────────────────────────────┐      │
│  │              INSTRUCTOR/ADMIN VIEWS                   │      │
│  │  (Separate navigation for instructors)                │      │
│  │  • Instructor Dashboard  • Learner Detail             │      │
│  │  • Course Builder        • Submission Review          │      │
│  │  • Analytics             • Broadcast                  │      │
│  └──────────────────────────────────────────────────────┘      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 Tab Bar (Bottom Navigation)

| Tab | Icon | Label (EN) | Label (AR) | Description |
|-----|------|------------|------------|-------------|
| Home | 🏠 | Home | الرئيسية | Daily plan, progress, quick actions |
| Learn | 📚 | Learn | تعلّم | Course library, lessons |
| Gym | 🎤 | Gym | التدريب | Pronunciation drills, exercises |
| Chat | 💬 | Chat | المحادثة | Instructor messaging, bookings |
| Profile | 👤 | Profile | الملف | Progress, settings, account |

---

## 3. Screen Specifications

### 3.1 Onboarding Flow

#### Screen: Welcome
**Purpose**: First impression, set tone
**Elements**:
- Voxa logo (centered, animated subtle glow)
- Tagline: "A voice that gets hired" / "صوت يُوظَّف"
- "Get Started" button (primary, large)
- Language selector (EN/AR) in corner
**Behavior**: Auto-detect device language, suggest accordingly

#### Screen: Language Select
**Purpose**: Choose UI language
**Elements**:
- Two large cards: "English" / "العربية"
- Visual flags/icons for each
- "Continue" button
**RTL Note**: If Arabic selected, app immediately switches to RTL

#### Screen: Diagnostic (Optional Skip)
**Purpose**: Assess starting level
**Elements**:
- Brief explanation (can skip for true beginners)
- 5-question mini assessment:
  1. Listening: "Which word do you hear?" (audio + 3 choices)
  2. Vocabulary: "What is this?" (image + 3 choices)
  3. Speaking: "Repeat this word" (record button)
  4. Reading: "Read this aloud" (short phrase)
  5. Self-assessment: "How confident are you in English?" (1-5 scale)
- "Skip - I'm a complete beginner" option
**Output**: Level tag (A0/A0+/A1) stored in profile

#### Screen: Goal Setting
**Purpose**: Personalize journey
**Elements**:
- "Why are you learning English?" (multi-select with icons):
  - 💼 Get a job / interview prep
  - 💬 Communicate at work
  - 🌍 Travel
  - 📱 Use technology/apps
  - 🚀 Start a business
  - 📚 Personal growth
- Daily commitment slider: 5/10/15/20 min
- "Continue" button
**Output**: Goals stored, influence content recommendations

#### Screen: Instructor Introduction
**Purpose**: Establish human connection
**Elements**:
- Instructor photo (professional, friendly)
- Welcome message (text + audio playable)
- "Your instructor speaks English. The app will help translate."
- Brief explanation of chat/call features
- "Meet Your Instructor" or "Continue"
**Behavior**: Plays short audio greeting automatically

#### Screen: Permissions
**Purpose**: Request necessary permissions
**Elements**:
- Microphone permission request (required for core features)
- Notifications permission request (optional)
- Explanation of why each is needed
- Visuals showing what you can do with permission
**Behavior**: Request one at a time; graceful handling if denied

---

### 3.2 Home Screen

**Purpose**: Daily hub, quick access, progress visibility

#### Layout
```
┌─────────────────────────────────────────┐
│  ☰ Menu                      🔔 Notif   │
├─────────────────────────────────────────┤
│                                         │
│  Good morning, Noor! 👋                 │
│  صباح الخير نور                         │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  🔥 5 Day Streak               │   │
│  │  ████████░░░░ 65% to next level │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📋 Today's Plan                        │
│  ┌─────────────────────────────────┐   │
│  │ ○ Lesson: Greetings Part 2      │   │
│  │ ○ Pronunciation: /th/ sounds    │   │
│  │ ○ Review: 12 words due          │   │
│  └─────────────────────────────────┘   │
│         [ Start Today's Plan ]          │
│                                         │
│  🎯 Active Mission                      │
│  ┌─────────────────────────────────┐   │
│  │ Send a professional greeting    │   │
│  │ WhatsApp message                │   │
│  │ Due: 2 days  [ Submit ]         │   │
│  └─────────────────────────────────┘   │
│                                         │
│  💬 Instructor                          │
│  ┌─────────────────────────────────┐   │
│  │ Coach replied to your message   │   │
│  │ 2 hours ago    [ View Chat ]    │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📊 Your Progress This Week             │
│  ┌─────────────────────────────────┐   │
│  │ Speaking ██████░░ 60%           │   │
│  │ Listening ████████░░ 80%        │   │
│  │ Vocabulary ███████░░░ 70%       │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
│   🏠      📚      🎤      💬      👤   │
└─────────────────────────────────────────┘
```

#### Elements Detail
1. **Header**: Hamburger menu (settings, help), notification bell with badge
2. **Greeting**: Personalized with name, time-appropriate (morning/afternoon/evening), bilingual
3. **Streak Card**: Fire emoji, streak count, progress bar to next level
4. **Today's Plan**: Checklist of recommended activities, "Start" CTA
5. **Active Mission**: Current mission with deadline, quick submit access
6. **Instructor Card**: Latest message preview, chat CTA
7. **Weekly Progress**: Visual bars for key skills

---

### 3.3 Learn Screen (Library)

**Purpose**: Browse and access all courses and lessons

#### Layout
```
┌─────────────────────────────────────────┐
│  ← Back                    🔍 Search    │
├─────────────────────────────────────────┤
│                                         │
│  📚 My Courses                          │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ [Image]                         │   │
│  │ Workplace English Foundations   │   │
│  │ أساسيات الإنجليزية للعمل         │   │
│  │ ████████░░ 12/20 sessions       │   │
│  │ Continue →                       │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ [Image]                         │   │
│  │ Interview Preparation           │   │
│  │ التحضير للمقابلات               │   │
│  │ ░░░░░░░░░░ Not started          │   │
│  │ 🔒 Complete Foundations first   │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📖 Available Courses                   │
│  ┌─────────────────────────────────┐   │
│  │ Entrepreneurship English        │   │
│  │ Coming Soon                      │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

---

### 3.4 Session Player

**Purpose**: Deliver lesson content

#### Layout
```
┌─────────────────────────────────────────┐
│  ← Back          Session 5 of 20        │
├─────────────────────────────────────────┤
│                                         │
│  Greetings at Work                      │
│  التحيات في العمل                       │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │                                 │   │
│  │     [Illustration/Video]        │   │
│  │     Two people shaking hands    │   │
│  │                                 │   │
│  └─────────────────────────────────┘   │
│                                         │
│  🔊 "Good morning"                      │
│     قود مورننق                          │
│     صباح الخير                          │
│                                         │
│     [ ▶️ Play ]  [ 🐢 Slow ]            │
│                                         │
│  ────────────────────────────────────   │
│                                         │
│  Your turn:                             │
│  ┌─────────────────────────────────┐   │
│  │                                 │   │
│  │     [ 🎤 Hold to Record ]       │   │
│  │                                 │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ← Previous          1/8         Next → │
│                                         │
└─────────────────────────────────────────┘
```

#### Content Types
1. **Vocabulary Card**: Word + image + audio + Arabic meaning + transliteration
2. **Dialogue**: Conversation with role highlighting, play all or line-by-line
3. **Grammar Point**: Simple rule with examples, visual aid
4. **Exercise**: Interactive practice (tap, record, type)
5. **Pronunciation Focus**: Mouth diagram, audio comparison

#### Bilingual Display Pattern
```
English:     Good morning
Translit:    قود مورننق (Arabic script showing English sounds)
Arabic:      صباح الخير (Arabic meaning)
```

---

### 3.5 Pronunciation Gym

**Purpose**: Dedicated pronunciation practice

#### Layout
```
┌─────────────────────────────────────────┐
│  ← Back              Pronunciation Gym  │
├─────────────────────────────────────────┤
│                                         │
│  🎯 Your Sound Mastery                  │
│  ┌─────────────────────────────────┐   │
│  │  p  b  v  f  th th  i  ee  ... │   │
│  │  🟢 🟢 🟡 🟡 🔴 🟡 🟢 🟢       │   │
│  │                                 │   │
│  │  Tap any sound to practice      │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📅 Today's Drill                       │
│  ┌─────────────────────────────────┐   │
│  │ Focus: /th/ sounds              │   │
│  │ "this" vs "dis"                 │   │
│  │ "three" vs "free"               │   │
│  │                                 │   │
│  │     [ Start 5-min Drill ]       │   │
│  └─────────────────────────────────┘   │
│                                         │
│  🎭 Practice Modes                      │
│  ┌────────┐ ┌────────┐ ┌────────┐      │
│  │Minimal │ │Shadow- │ │Reading │      │
│  │ Pairs  │ │  ing   │ │ Aloud  │      │
│  └────────┘ └────────┘ └────────┘      │
│                                         │
│  🏆 Weekly Exam                         │
│  ┌─────────────────────────────────┐   │
│  │ Test your progress this week    │   │
│  │ Available: Saturday             │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

#### Phoneme Heatmap Detail
```
┌──────────────────────────────────────────┐
│  Sound Mastery Heatmap                   │
├──────────────────────────────────────────┤
│                                          │
│  Consonants:                             │
│  ┌────┬────┬────┬────┬────┬────┬────┐   │
│  │ p  │ b  │ t  │ d  │ k  │ g  │ f  │   │
│  │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟡 │   │
│  ├────┼────┼────┼────┼────┼────┼────┤   │
│  │ v  │ th │ th │ s  │ z  │ sh │ ch │   │
│  │ 🟡 │ 🔴 │ 🟡 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │   │
│  └────┴────┴────┴────┴────┴────┴────┘   │
│                                          │
│  Vowels:                                 │
│  ┌────┬────┬────┬────┬────┬────┐        │
│  │ i  │ ee │ e  │ a  │ o  │ u  │        │
│  │ 🟡 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │        │
│  └────┴────┴────┴────┴────┴────┘        │
│                                          │
│  🔴 Needs work  🟡 Improving  🟢 Mastered │
│                                          │
└──────────────────────────────────────────┘
```

---

### 3.6 Interview Mirror

**Purpose**: Practice and record interview answers

#### Layout
```
┌─────────────────────────────────────────┐
│  ← Back              Interview Mirror   │
├─────────────────────────────────────────┤
│                                         │
│  ┌─────────────────────────────────┐   │
│  │                                 │   │
│  │    [Camera Preview / Avatar]    │   │
│  │                                 │   │
│  │    Your video will appear here  │   │
│  │                                 │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ❓ Question:                           │
│  "Tell me about yourself"               │
│  "أخبرني عن نفسك"                       │
│                                         │
│  💡 Tip: Structure your answer:         │
│     1. Current role                     │
│     2. Key experience                   │
│     3. Why this job                     │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │                                 │   │
│  │     [ 🔴 Record Answer ]        │   │
│  │                                 │   │
│  │  Audio only  |  Video + Audio   │   │
│  │                                 │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📁 My Recordings (3)                   │
│  ┌─────────────────────────────────┐   │
│  │ Jan 15 - 1:23  ▶️  📤  🗑️      │   │
│  │ Jan 10 - 0:58  ▶️  📤  🗑️      │   │
│  │ Jan 5 - 1:45   ▶️  📤  🗑️      │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

#### Recording Flow
1. Select question from bank
2. Choose audio-only or video+audio
3. Press and hold (or tap to start/stop)
4. Preview recording
5. Save locally or upload for review
6. Get automated feedback (filler words, pace)

---

### 3.7 Mission Screen

**Purpose**: View and submit real-world missions

#### Layout
```
┌─────────────────────────────────────────┐
│  ← Back                      Missions   │
├─────────────────────────────────────────┤
│                                         │
│  🎯 Active Mission                      │
│  ┌─────────────────────────────────┐   │
│  │ Send a Professional Greeting    │   │
│  │                                 │   │
│  │ Task: Send a "Good morning"     │   │
│  │ WhatsApp message to a colleague │   │
│  │ or friend in English.           │   │
│  │                                 │   │
│  │ المهمة: أرسل رسالة "صباح الخير" │   │
│  │ واتساب بالإنجليزية              │   │
│  │                                 │   │
│  │ Example:                        │   │
│  │ "Good morning! Hope you have    │   │
│  │  a great day."                  │   │
│  │                                 │   │
│  │ Due: 2 days remaining           │   │
│  │                                 │   │
│  │ [ Submit Evidence ]             │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ✅ Completed Missions (5)              │
│  ┌─────────────────────────────────┐   │
│  │ ✓ Introduce yourself (audio)    │   │
│  │ ✓ Spell your name               │   │
│  │ ✓ Say your phone number         │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

#### Submission Types
- **Text**: Type or paste message
- **Audio**: Record yourself
- **Screenshot**: Upload image proof
- **Video**: Record video evidence

---

### 3.8 Chat Screen

**Purpose**: Communicate with instructor

#### Layout
```
┌─────────────────────────────────────────┐
│  ← Back    Coach Sarah    🟢 Online     │
├─────────────────────────────────────────┤
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ 📅 Office Hours:                │   │
│  │ Sun-Thu 9am-5pm (Riyadh)        │   │
│  │ Response within 4 hours         │   │
│  │                    [ Book Call ]│   │
│  └─────────────────────────────────┘   │
│                                         │
│        Wednesday, Jan 15                │
│                                         │
│  ┌──────────────────────────┐          │
│  │ Hi Noor! Great job on    │  2:30pm  │
│  │ your pronunciation       │          │
│  │ practice yesterday.      │          │
│  │ Keep it up! 🌟           │          │
│  └──────────────────────────┘          │
│                                         │
│           ┌──────────────────────────┐ │
│   3:15pm  │ Thank you! I practiced  │ │
│           │ the /th/ sound. Is this │ │
│           │ correct? [🔊 0:05]      │ │
│           └──────────────────────────┘ │
│                                         │
│  ┌──────────────────────────┐          │
│  │ Nice try! Push your      │  3:45pm  │
│  │ tongue forward a bit     │          │
│  │ more. Like this:         │          │
│  │ [🔊 0:08]                │          │
│  └──────────────────────────┘          │
│                                         │
│─────────────────────────────────────────│
│ [Type message...]       🎤  📎  Send   │
└─────────────────────────────────────────┘
```

#### Features
- Text messages
- Voice notes (hold to record)
- Image/file attachments
- Seen receipts
- Online/offline status
- Quick replies for common phrases

---

### 3.9 Call Booking

**Purpose**: Schedule voice sessions with instructor

#### Layout
```
┌─────────────────────────────────────────┐
│  ← Back                 Book a Session  │
├─────────────────────────────────────────┤
│                                         │
│  📞 Voice Session with Coach            │
│                                         │
│  Duration: 15 minutes                   │
│                                         │
│  Select a date:                         │
│  ┌─────────────────────────────────┐   │
│  │    January 2026                 │   │
│  │ Su Mo Tu We Th Fr Sa            │   │
│  │              1  2  3  4         │   │
│  │  5  6  7  8  9 10 11           │   │
│  │ 12 13 14 15 [16] 17 18         │   │
│  │ 19 20 21 22 23 24 25           │   │
│  └─────────────────────────────────┘   │
│                                         │
│  Available times (Thursday, Jan 16):    │
│  ┌────────┐ ┌────────┐ ┌────────┐      │
│  │ 10:00  │ │ 11:00  │ │ 14:00  │      │
│  │  AM    │ │  AM    │ │  PM    │      │
│  └────────┘ └────────┘ └────────┘      │
│  ┌────────┐ ┌────────┐                  │
│  │ 15:00  │ │ 16:00  │                  │
│  │  PM    │ │  PM    │                  │
│  └────────┘ └────────┘                  │
│                                         │
│  What would you like to discuss?        │
│  ┌─────────────────────────────────┐   │
│  │ (Optional note for instructor)  │   │
│  └─────────────────────────────────┘   │
│                                         │
│         [ Confirm Booking ]             │
│                                         │
└─────────────────────────────────────────┘
```

---

### 3.10 Profile Screen

**Purpose**: View progress, settings, account

#### Layout
```
┌─────────────────────────────────────────┐
│  ⚙️ Settings                            │
├─────────────────────────────────────────┤
│                                         │
│       [Profile Photo]                   │
│         Noor Ahmed                      │
│     Member since Jan 2026               │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ 🔥 45        📚 23      🎯 8    │   │
│  │ Day         Lessons   Missions  │   │
│  │ Streak      Done      Complete  │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📊 Progress Report                     │
│  ┌─────────────────────────────────┐   │
│  │ Current Level: A0+              │   │
│  │ ████████░░ 80% to A1            │   │
│  │                                 │   │
│  │ Speaking    ██████░░░░ 60%     │   │
│  │ Listening   ████████░░ 80%     │   │
│  │ Vocabulary  ███████░░░ 70%     │   │
│  │ Pronunciation █████░░░░ 50%    │   │
│  │                                 │   │
│  │    [ View Full Report ]         │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📋 Menu                                │
│  ├─ 📥 Downloaded Content              │
│  ├─ 🏆 Achievements                    │
│  ├─ 📊 Learning History                │
│  ├─ 🔔 Notification Settings           │
│  ├─ 🌐 Language (العربية)              │
│  ├─ ❓ Help & FAQ                      │
│  ├─ 📜 Privacy Policy                  │
│  └─ 🚪 Sign Out                        │
│                                         │
└─────────────────────────────────────────┘
```

---

### 3.11 Instructor Dashboard

**Purpose**: Manage learners, content, and communications

#### Layout
```
┌─────────────────────────────────────────┐
│  ☰ Menu              Instructor Panel   │
├─────────────────────────────────────────┤
│                                         │
│  👋 Welcome back, Coach Sarah           │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ 👥 42     💬 8      📝 5        │   │
│  │ Active   Unread   Pending      │   │
│  │ Learners Messages Submissions  │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ⚠️ Needs Attention                     │
│  ┌─────────────────────────────────┐   │
│  │ 🔴 Sara - Inactive 7 days       │   │
│  │ 🟡 Fatima - Struggling with /v/ │   │
│  │ 🟡 Maha - Mission overdue       │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📬 Recent Messages                     │
│  ┌─────────────────────────────────┐   │
│  │ Noor: Thank you! I practiced... │   │
│  │ Reem: Can we reschedule...      │   │
│  │ Huda: [Voice note 0:12]         │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📋 Quick Actions                       │
│  ┌────────┐ ┌────────┐ ┌────────┐      │
│  │Review  │ │Send    │ │Manage  │      │
│  │Submis- │ │Broad-  │ │Courses │      │
│  │sions   │ │cast    │ │        │      │
│  └────────┘ └────────┘ └────────┘      │
│                                         │
│  📅 Today's Schedule                    │
│  ┌─────────────────────────────────┐   │
│  │ 10:00 - Call with Noor          │   │
│  │ 14:00 - Call with Sara          │   │
│  │ 16:00 - Group Q&A               │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

---

### 3.12 Course Builder (Instructor)

**Purpose**: Create and manage course content

#### Layout
```
┌─────────────────────────────────────────┐
│  ← Back                  Course Builder │
├─────────────────────────────────────────┤
│                                         │
│  📚 Workplace English Foundations       │
│  Status: Published  [Edit] [Preview]    │
│                                         │
│  Sessions (20):                         │
│  ┌─────────────────────────────────┐   │
│  │ 1. ✅ Greetings Basics          │   │
│  │ 2. ✅ Introducing Yourself      │   │
│  │ 3. ✅ Numbers & Phone           │   │
│  │ 4. 📝 Time & Scheduling [DRAFT] │   │
│  │ 5. ➕ Add Session               │   │
│  └─────────────────────────────────┘   │
│                                         │
│  Session Editor:                        │
│  ┌─────────────────────────────────┐   │
│  │ Title: Time & Scheduling        │   │
│  │ Title (AR): الوقت والمواعيد     │   │
│  │                                 │   │
│  │ Components:                     │   │
│  │ ├─ 📖 Lesson Content            │   │
│  │ ├─ 📝 Vocabulary (12 words)     │   │
│  │ ├─ 🎧 Listening Exercise        │   │
│  │ ├─ 🎤 Speaking Practice         │   │
│  │ ├─ ❓ Quiz (5 questions)        │   │
│  │ └─ 🎯 Mission                   │   │
│  │                                 │   │
│  │ [+ Add Component]               │   │
│  │                                 │   │
│  │ [Save Draft] [Preview] [Publish]│   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

---

## 4. Key User Journeys

### 4.1 Journey: First Day (A0 Learner)

```
1. Download app → Open
2. See welcome screen → Tap "Get Started"
3. Select Arabic as UI language
4. Take diagnostic OR skip as beginner
5. Set goals: "Get a job" + 10 min/day
6. Meet instructor (see photo, hear greeting)
7. Grant microphone permission
8. Land on Home screen
9. See "Today's Plan" with first lesson
10. Tap "Start" → Enter first lesson
11. Learn "Hello" with audio + visuals
12. Record "Hello" → Get encouraging feedback
13. Complete 3 vocabulary items
14. See celebration + streak started
15. Receive notification reminder next day
```

### 4.2 Journey: Weekly Mission Completion

```
1. Open app → See active mission on Home
2. Read mission: "Send a professional WhatsApp"
3. Tap mission → See details + example
4. Compose message in real WhatsApp
5. Take screenshot of sent message
6. Return to app → Tap "Submit Evidence"
7. Upload screenshot
8. Add optional note
9. Submit → See "Pending Review" status
10. Instructor reviews → Approves with comment
11. Learner gets notification → Mission completed!
12. New unit unlocks → Progress bar updates
```

### 4.3 Journey: Pronunciation Drill

```
1. Open app → Tap "Gym" tab
2. See sound heatmap → Tap red /th/ sound
3. Enter /th/ drill mode
4. Hear native "this" → See mouth diagram
5. Tap record → Say "this"
6. Get feedback: "Push tongue forward more"
7. Try again → Improvement detected
8. Complete 5 minimal pairs (this/dis, three/free)
9. See score → Heatmap updates (red → yellow)
10. Get "Great progress!" celebration
```

### 4.4 Journey: Booking Instructor Call

```
1. Open app → Tap "Chat" tab
2. See instructor profile → Tap "Book Call"
3. Select available date on calendar
4. Choose time slot (10:00 AM)
5. Add note: "Want to practice interview"
6. Confirm booking
7. Get confirmation + calendar invite
8. Receive reminder 1 hour before
9. Tap "Join Call" → Opens Jitsi Meet
10. Have 15-minute session
11. After call → See session notes in chat
```

---

## 5. Component Library (Design System)

### 5.1 Colors
```
Primary:     #0F766E (Deep Teal)
Secondary:   #F59E0B (Soft Gold)
Accent:      #E11D48 (Rose)
Success:     #10B981 (Emerald)
Warning:     #F59E0B (Amber)
Error:       #EF4444 (Red)
Background:  #FAFAF9 (Warm White)
Surface:     #FFFFFF (White)
Text:        #1C1917 (Charcoal)
Text Muted:  #78716C (Gray)
Border:      #E7E5E4 (Light Gray)
```

### 5.2 Typography
```
Font Family: Inter (Latin), Noto Sans Arabic (Arabic)

Heading 1:   24px / 700 / 1.2 line-height
Heading 2:   20px / 600 / 1.3
Heading 3:   18px / 600 / 1.4
Body:        16px / 400 / 1.5
Body Small:  14px / 400 / 1.5
Caption:     12px / 400 / 1.4

Arabic adds 2px to sizes for readability
```

### 5.3 Spacing
```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
```

### 5.4 Components
- **Button**: Primary, Secondary, Ghost, Danger
- **Input**: Text, Password, Textarea, Search
- **Card**: Elevated, Outlined, Flat
- **Progress**: Bar, Circle, Steps
- **Badge**: Status, Count, Icon
- **Avatar**: Image, Initials, Status dot
- **Tab Bar**: 5 items max, icons + labels
- **Recording Button**: Large, pulse animation
- **Audio Player**: Waveform, play/pause, speed
- **Heatmap Cell**: Color + tap target

---

## 6. Accessibility Requirements

### 6.1 Visual
- Minimum contrast ratio 4.5:1 for text
- Touch targets minimum 44x44px
- Focus indicators visible
- No color-only information

### 6.2 Audio
- All audio has text alternatives
- Captions for video content
- Adjustable playback speed
- Volume controls

### 6.3 Motor
- No time-limited interactions (except explicit drills)
- Undo for destructive actions
- Large tap targets
- No complex gestures required

### 6.4 Screen Readers
- Semantic headings
- Image alt text
- Button labels
- Status announcements

---

## 7. RTL Implementation Notes

### 7.1 Layout Mirroring
- Flexbox `direction: rtl`
- Icons that indicate direction flip (arrows, etc.)
- Icons that don't indicate direction stay same (play, mic, etc.)
- Padding/margins flip
- Text alignment follows language

### 7.2 Mixed Content
- English words in Arabic context: keep LTR
- Numbers: keep LTR
- Phone numbers, emails: keep LTR
- Progress bars: can stay LTR or flip (consistent choice)

### 7.3 Testing
- Test every screen in both languages
- Test text overflow/truncation
- Test with long Arabic strings
- Test mixed content scenarios
