# Voxa - Data Model

**Version**: 1.0
**Date**: January 2026

---

## 1. Overview

This document defines the PostgreSQL database schema for Voxa. The database is hosted on Supabase and uses Row Level Security (RLS) for data isolation.

---

## 2. Entity Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              VOXA DATA MODEL                                     │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌──────────────┐         ┌──────────────┐         ┌──────────────┐            │
│  │    users     │────────<│   profiles   │>────────│    roles     │            │
│  │  (Supabase)  │         │              │         │              │            │
│  └──────────────┘         └──────┬───────┘         └──────────────┘            │
│                                  │                                              │
│         ┌────────────────────────┼────────────────────────┐                    │
│         │                        │                        │                    │
│         ▼                        ▼                        ▼                    │
│  ┌──────────────┐         ┌──────────────┐         ┌──────────────┐            │
│  │   courses    │         │ user_goals   │         │ user_settings│            │
│  │              │         │              │         │              │            │
│  └──────┬───────┘         └──────────────┘         └──────────────┘            │
│         │                                                                       │
│         ▼                                                                       │
│  ┌──────────────┐                                                              │
│  │   modules    │                                                              │
│  │              │                                                              │
│  └──────┬───────┘                                                              │
│         │                                                                       │
│         ▼                                                                       │
│  ┌──────────────┐         ┌──────────────┐         ┌──────────────┐            │
│  │   sessions   │────────>│    units     │────────>│ unit_content │            │
│  │              │         │              │         │   (JSONB)    │            │
│  └──────┬───────┘         └──────┬───────┘         └──────────────┘            │
│         │                        │                                              │
│         │                        ▼                                              │
│         │                 ┌──────────────┐         ┌──────────────┐            │
│         │                 │  vocabulary  │────────>│  srs_items   │            │
│         │                 │              │         │              │            │
│         │                 └──────────────┘         └──────────────┘            │
│         │                                                                       │
│         ▼                                                                       │
│  ┌──────────────┐         ┌──────────────┐         ┌──────────────┐            │
│  │   missions   │────────>│ submissions  │────────>│submission_   │            │
│  │              │         │              │         │   assets     │            │
│  └──────────────┘         └──────────────┘         └──────────────┘            │
│                                                                                 │
│  ┌──────────────┐         ┌──────────────┐         ┌──────────────┐            │
│  │   attempts   │────────>│audio_assets  │────────>│phoneme_scores│            │
│  │              │         │              │         │              │            │
│  └──────────────┘         └──────────────┘         └──────────────┘            │
│                                                                                 │
│  ┌──────────────┐         ┌──────────────┐         ┌──────────────┐            │
│  │video_assets  │         │ progress     │         │achievements  │            │
│  │              │         │              │         │              │            │
│  └──────────────┘         └──────────────┘         └──────────────┘            │
│                                                                                 │
│  ┌──────────────┐         ┌──────────────┐         ┌──────────────┐            │
│  │chat_threads  │────────>│  messages    │         │call_bookings │            │
│  │              │         │              │         │              │            │
│  └──────────────┘         └──────────────┘         └──────────────┘            │
│                                                                                 │
│  ┌──────────────┐         ┌──────────────┐         ┌──────────────┐            │
│  │instructor_   │         │notifications │         │   events     │            │
│  │   notes      │         │              │         │ (analytics)  │            │
│  └──────────────┘         └──────────────┘         └──────────────┘            │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Schema Definition

### 3.1 Core User Tables

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enum types
CREATE TYPE user_role AS ENUM ('learner', 'instructor', 'admin');
CREATE TYPE language_code AS ENUM ('en', 'ar');
CREATE TYPE proficiency_level AS ENUM ('a0', 'a0_plus', 'a1', 'a1_plus', 'a2', 'a2_plus', 'b1');
CREATE TYPE content_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE submission_status AS ENUM ('pending', 'approved', 'needs_revision', 'rejected');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'completed', 'cancelled');
CREATE TYPE srs_status AS ENUM ('new', 'learning', 'review', 'graduated');

-- Profiles table (extends Supabase auth.users)
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    full_name TEXT NOT NULL,
    full_name_ar TEXT,
    avatar_url TEXT,
    role user_role NOT NULL DEFAULT 'learner',
    ui_language language_code NOT NULL DEFAULT 'ar',
    current_level proficiency_level DEFAULT 'a0',
    timezone TEXT DEFAULT 'Asia/Riyadh',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- User goals (from onboarding)
CREATE TABLE user_goals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    goal_type TEXT NOT NULL, -- 'job', 'workplace', 'travel', 'tech', 'business', 'personal'
    priority INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, goal_type)
);

-- User settings
CREATE TABLE user_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    daily_goal_minutes INTEGER DEFAULT 10,
    notifications_enabled BOOLEAN DEFAULT true,
    reminder_time TIME DEFAULT '09:00',
    sound_effects_enabled BOOLEAN DEFAULT true,
    auto_play_audio BOOLEAN DEFAULT true,
    playback_speed DECIMAL(2,1) DEFAULT 1.0,
    offline_mode_enabled BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Instructor availability (for booking)
CREATE TABLE instructor_availability (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    instructor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    day_of_week INTEGER NOT NULL, -- 0=Sunday, 6=Saturday
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    slot_duration_minutes INTEGER DEFAULT 15,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT valid_day CHECK (day_of_week >= 0 AND day_of_week <= 6),
    CONSTRAINT valid_times CHECK (start_time < end_time)
);

-- Learner-instructor assignments
CREATE TABLE learner_instructors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    learner_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    instructor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    assigned_at TIMESTAMPTZ DEFAULT NOW(),
    is_primary BOOLEAN DEFAULT true,
    UNIQUE(learner_id, instructor_id)
);
```

### 3.2 Course & Content Tables

```sql
-- Courses
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    description TEXT,
    description_ar TEXT,
    cover_image_url TEXT,
    target_level proficiency_level DEFAULT 'a0',
    estimated_hours INTEGER,
    status content_status DEFAULT 'draft',
    sort_order INTEGER DEFAULT 0,
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Modules (grouping of sessions within a course)
CREATE TABLE modules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    slug TEXT NOT NULL,
    title TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    description TEXT,
    description_ar TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(course_id, slug)
);

-- Sessions (lessons within a module)
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    module_id UUID NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
    slug TEXT NOT NULL,
    title TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    description TEXT,
    description_ar TEXT,
    estimated_minutes INTEGER DEFAULT 15,
    sort_order INTEGER DEFAULT 0,
    is_gate BOOLEAN DEFAULT false, -- Must complete to proceed
    status content_status DEFAULT 'draft',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(module_id, slug)
);

-- Units (content blocks within a session)
CREATE TABLE units (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
    unit_type TEXT NOT NULL, -- 'lesson', 'vocabulary', 'exercise', 'quiz', 'pronunciation', 'dialogue'
    title TEXT,
    title_ar TEXT,
    sort_order INTEGER DEFAULT 0,
    content JSONB NOT NULL DEFAULT '{}', -- Flexible content structure
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Vocabulary items (can be extracted from units for SRS)
CREATE TABLE vocabulary (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES sessions(id) ON DELETE SET NULL,
    word TEXT NOT NULL,
    word_ar TEXT NOT NULL, -- Arabic meaning
    transliteration TEXT, -- Arabic script for English pronunciation
    phonetic TEXT, -- IPA
    part_of_speech TEXT,
    example_sentence TEXT,
    example_sentence_ar TEXT,
    audio_url TEXT,
    image_url TEXT,
    difficulty INTEGER DEFAULT 1, -- 1-5
    tags TEXT[], -- e.g., ['workplace', 'greetings']
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Missions
CREATE TABLE missions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES sessions(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    description TEXT NOT NULL,
    description_ar TEXT NOT NULL,
    instructions JSONB, -- Step by step instructions
    example TEXT, -- Example of correct completion
    submission_type TEXT NOT NULL, -- 'text', 'audio', 'screenshot', 'video'
    rubric JSONB, -- Scoring rubric for instructor
    points INTEGER DEFAULT 10,
    deadline_days INTEGER DEFAULT 7,
    sort_order INTEGER DEFAULT 0,
    status content_status DEFAULT 'draft',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.3 Learning Progress Tables

```sql
-- User course enrollment
CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    progress_percent INTEGER DEFAULT 0,
    UNIQUE(user_id, course_id)
);

-- Session completion tracking
CREATE TABLE session_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
    started_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    progress_percent INTEGER DEFAULT 0,
    time_spent_seconds INTEGER DEFAULT 0,
    UNIQUE(user_id, session_id)
);

-- Unit completion tracking
CREATE TABLE unit_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    unit_id UUID NOT NULL REFERENCES units(id) ON DELETE CASCADE,
    completed_at TIMESTAMPTZ,
    score INTEGER, -- 0-100
    attempts INTEGER DEFAULT 0,
    data JSONB, -- Unit-specific data (answers, etc.)
    UNIQUE(user_id, unit_id)
);

-- Attempts (generic for any activity)
CREATE TABLE attempts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    activity_type TEXT NOT NULL, -- 'unit', 'quiz', 'pronunciation', 'interview'
    activity_id UUID NOT NULL, -- References the specific activity
    started_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    score INTEGER, -- 0-100
    max_score INTEGER DEFAULT 100,
    time_spent_seconds INTEGER,
    data JSONB, -- Activity-specific result data
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- SRS items (spaced repetition)
CREATE TABLE srs_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    item_type TEXT NOT NULL, -- 'vocabulary', 'phoneme', 'phrase'
    item_id UUID NOT NULL, -- References vocabulary, phoneme, etc.
    status srs_status DEFAULT 'new',
    ease_factor DECIMAL(3,2) DEFAULT 2.5,
    interval_days INTEGER DEFAULT 1,
    repetitions INTEGER DEFAULT 0,
    next_review_at TIMESTAMPTZ DEFAULT NOW(),
    last_review_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, item_type, item_id)
);

-- SRS reviews history
CREATE TABLE srs_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    srs_item_id UUID NOT NULL REFERENCES srs_items(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    quality INTEGER NOT NULL, -- 0-5 (SM-2 scale)
    response_time_ms INTEGER,
    reviewed_at TIMESTAMPTZ DEFAULT NOW()
);

-- Streaks
CREATE TABLE streaks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    current_streak INTEGER DEFAULT 0,
    longest_streak INTEGER DEFAULT 0,
    last_activity_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily activity log (for streak tracking)
CREATE TABLE daily_activity (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    activity_date DATE NOT NULL DEFAULT CURRENT_DATE,
    lessons_completed INTEGER DEFAULT 0,
    exercises_completed INTEGER DEFAULT 0,
    recordings_made INTEGER DEFAULT 0,
    minutes_spent INTEGER DEFAULT 0,
    xp_earned INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, activity_date)
);
```

### 3.4 Audio & Pronunciation Tables

```sql
-- Audio recordings
CREATE TABLE audio_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    asset_type TEXT NOT NULL, -- 'pronunciation', 'reading', 'mission', 'interview', 'voice_note'
    reference_type TEXT, -- 'unit', 'vocabulary', 'mission', etc.
    reference_id UUID, -- ID of the related item
    storage_path TEXT NOT NULL, -- Supabase storage path
    duration_seconds DECIMAL(8,2),
    file_size_bytes INTEGER,
    mime_type TEXT DEFAULT 'audio/webm',
    transcript TEXT, -- ASR result
    transcript_confidence DECIMAL(4,3), -- 0-1
    expected_text TEXT, -- What should have been said
    is_processed BOOLEAN DEFAULT false,
    processing_error TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Phoneme definitions (reference table)
CREATE TABLE phonemes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    symbol TEXT UNIQUE NOT NULL, -- IPA symbol
    name TEXT NOT NULL,
    name_ar TEXT,
    category TEXT NOT NULL, -- 'consonant', 'vowel'
    description TEXT,
    description_ar TEXT,
    mouth_position_image_url TEXT,
    audio_example_url TEXT,
    common_errors_ar TEXT[], -- Common errors for Arabic speakers
    tips TEXT, -- Learning tips
    tips_ar TEXT,
    sort_order INTEGER DEFAULT 0
);

-- User phoneme mastery
CREATE TABLE phoneme_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    phoneme_id UUID NOT NULL REFERENCES phonemes(id) ON DELETE CASCADE,
    mastery_score INTEGER DEFAULT 0, -- 0-100
    total_attempts INTEGER DEFAULT 0,
    successful_attempts INTEGER DEFAULT 0,
    last_practiced_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, phoneme_id)
);

-- Pronunciation attempt details
CREATE TABLE pronunciation_attempts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    audio_asset_id UUID NOT NULL REFERENCES audio_assets(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    overall_score INTEGER, -- 0-100
    accuracy_score INTEGER, -- 0-100
    fluency_score INTEGER, -- 0-100
    completeness_score INTEGER, -- 0-100
    phoneme_results JSONB, -- {phoneme_id: {score, detected, expected, error_type}}
    feedback TEXT,
    feedback_ar TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Video recordings (Interview Mirror)
CREATE TABLE video_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    asset_type TEXT DEFAULT 'interview', -- 'interview', 'practice'
    reference_type TEXT, -- 'interview_question'
    reference_id UUID,
    storage_path TEXT NOT NULL,
    thumbnail_path TEXT,
    duration_seconds DECIMAL(8,2),
    file_size_bytes INTEGER,
    mime_type TEXT DEFAULT 'video/mp4',
    is_uploaded BOOLEAN DEFAULT false, -- False = local only
    processing_status TEXT DEFAULT 'pending', -- 'pending', 'processing', 'completed', 'error'
    analysis_results JSONB, -- Scoring results
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Interview questions bank
CREATE TABLE interview_questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category TEXT NOT NULL, -- 'introduction', 'experience', 'behavioral', 'situational'
    question TEXT NOT NULL,
    question_ar TEXT NOT NULL,
    tips TEXT,
    tips_ar TEXT,
    sample_answer TEXT,
    sample_answer_ar TEXT,
    difficulty INTEGER DEFAULT 1, -- 1-3
    sort_order INTEGER DEFAULT 0,
    status content_status DEFAULT 'published',
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.5 Mission & Submission Tables

```sql
-- Mission submissions
CREATE TABLE submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    mission_id UUID NOT NULL REFERENCES missions(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    status submission_status DEFAULT 'pending',
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ,
    reviewed_by UUID REFERENCES profiles(id),
    score INTEGER, -- 0-100
    rubric_scores JSONB, -- Individual rubric item scores
    feedback TEXT,
    feedback_ar TEXT,
    retry_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Submission assets (evidence)
CREATE TABLE submission_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    submission_id UUID NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
    asset_type TEXT NOT NULL, -- 'text', 'audio', 'image', 'video'
    content TEXT, -- For text submissions
    storage_path TEXT, -- For file submissions
    file_size_bytes INTEGER,
    mime_type TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.6 Communication Tables

```sql
-- Chat threads
CREATE TABLE chat_threads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    thread_type TEXT NOT NULL DEFAULT 'direct', -- 'direct', 'group', 'broadcast'
    title TEXT, -- For group/broadcast
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Thread participants
CREATE TABLE chat_participants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    thread_id UUID NOT NULL REFERENCES chat_threads(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    role TEXT DEFAULT 'member', -- 'member', 'admin'
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    last_read_at TIMESTAMPTZ,
    is_muted BOOLEAN DEFAULT false,
    UNIQUE(thread_id, user_id)
);

-- Messages
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    thread_id UUID NOT NULL REFERENCES chat_threads(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    message_type TEXT DEFAULT 'text', -- 'text', 'audio', 'image', 'file', 'system'
    content TEXT, -- Text content
    media_url TEXT, -- For media messages
    media_duration_seconds DECIMAL(8,2), -- For audio
    reply_to_id UUID REFERENCES messages(id),
    is_edited BOOLEAN DEFAULT false,
    is_deleted BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Message read receipts
CREATE TABLE message_reads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    message_id UUID NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    read_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(message_id, user_id)
);

-- Call bookings
CREATE TABLE call_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    learner_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    instructor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    scheduled_at TIMESTAMPTZ NOT NULL,
    duration_minutes INTEGER DEFAULT 15,
    status booking_status DEFAULT 'pending',
    notes TEXT, -- Learner notes about what they want to discuss
    jitsi_room_id TEXT, -- Generated room ID
    jitsi_room_url TEXT,
    completed_at TIMESTAMPTZ,
    instructor_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Instructor notes about learners
CREATE TABLE instructor_notes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    instructor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    learner_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    note TEXT NOT NULL,
    note_type TEXT DEFAULT 'general', -- 'general', 'progress', 'concern', 'followup'
    is_private BOOLEAN DEFAULT true, -- Only visible to instructor
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    type TEXT NOT NULL, -- 'message', 'mission', 'reminder', 'achievement', 'call', 'system'
    title TEXT NOT NULL,
    title_ar TEXT,
    body TEXT,
    body_ar TEXT,
    data JSONB, -- Additional data for deep linking
    is_read BOOLEAN DEFAULT false,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.7 Analytics & Events Tables

```sql
-- Events (analytics)
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    event_name TEXT NOT NULL,
    event_category TEXT, -- 'learning', 'engagement', 'social', 'system'
    properties JSONB DEFAULT '{}',
    device_info JSONB, -- Platform, version, etc.
    session_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Achievements
CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    name_ar TEXT NOT NULL,
    description TEXT,
    description_ar TEXT,
    icon_url TEXT,
    category TEXT, -- 'streak', 'pronunciation', 'completion', 'social'
    criteria JSONB, -- Conditions to unlock
    points INTEGER DEFAULT 10,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User achievements
CREATE TABLE user_achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    achievement_id UUID NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
    earned_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, achievement_id)
);

-- Progress snapshots (for historical tracking)
CREATE TABLE progress_snapshots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    snapshot_date DATE NOT NULL,
    level proficiency_level,
    overall_score INTEGER,
    speaking_score INTEGER,
    listening_score INTEGER,
    vocabulary_score INTEGER,
    pronunciation_score INTEGER,
    data JSONB, -- Additional metrics
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, snapshot_date)
);
```

---

## 4. Indexes

```sql
-- Profiles
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_email ON profiles(email);

-- Enrollments
CREATE INDEX idx_enrollments_user ON enrollments(user_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);

-- Session progress
CREATE INDEX idx_session_progress_user ON session_progress(user_id);
CREATE INDEX idx_session_progress_session ON session_progress(session_id);

-- SRS items
CREATE INDEX idx_srs_items_user ON srs_items(user_id);
CREATE INDEX idx_srs_items_next_review ON srs_items(user_id, next_review_at);
CREATE INDEX idx_srs_items_status ON srs_items(user_id, status);

-- Audio assets
CREATE INDEX idx_audio_assets_user ON audio_assets(user_id);
CREATE INDEX idx_audio_assets_type ON audio_assets(user_id, asset_type);
CREATE INDEX idx_audio_assets_unprocessed ON audio_assets(is_processed) WHERE is_processed = false;

-- Phoneme scores
CREATE INDEX idx_phoneme_scores_user ON phoneme_scores(user_id);
CREATE INDEX idx_phoneme_scores_mastery ON phoneme_scores(user_id, mastery_score);

-- Messages
CREATE INDEX idx_messages_thread ON messages(thread_id, created_at DESC);
CREATE INDEX idx_messages_sender ON messages(sender_id);

-- Call bookings
CREATE INDEX idx_bookings_learner ON call_bookings(learner_id, scheduled_at);
CREATE INDEX idx_bookings_instructor ON call_bookings(instructor_id, scheduled_at);
CREATE INDEX idx_bookings_status ON call_bookings(status, scheduled_at);

-- Submissions
CREATE INDEX idx_submissions_user ON submissions(user_id);
CREATE INDEX idx_submissions_mission ON submissions(mission_id);
CREATE INDEX idx_submissions_pending ON submissions(status) WHERE status = 'pending';

-- Notifications
CREATE INDEX idx_notifications_user ON notifications(user_id, created_at DESC);
CREATE INDEX idx_notifications_unread ON notifications(user_id, is_read) WHERE is_read = false;

-- Events
CREATE INDEX idx_events_user ON events(user_id, created_at DESC);
CREATE INDEX idx_events_name ON events(event_name, created_at DESC);
CREATE INDEX idx_events_created ON events(created_at DESC);

-- Daily activity
CREATE INDEX idx_daily_activity_user ON daily_activity(user_id, activity_date DESC);

-- Full-text search on courses
CREATE INDEX idx_courses_search ON courses USING gin(to_tsvector('english', title || ' ' || COALESCE(description, '')));
```

---

## 5. Row Level Security (RLS) Policies

```sql
-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE unit_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE srs_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE srs_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE audio_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE phoneme_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE call_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE instructor_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE streaks ENABLE ROW LEVEL SECURITY;

-- Helper function to check user role
CREATE OR REPLACE FUNCTION auth.user_role()
RETURNS user_role AS $$
  SELECT role FROM profiles WHERE id = auth.uid()
$$ LANGUAGE sql SECURITY DEFINER;

-- Helper function to check if user is instructor of learner
CREATE OR REPLACE FUNCTION is_instructor_of(learner_uuid UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM learner_instructors
    WHERE instructor_id = auth.uid() AND learner_id = learner_uuid
  )
$$ LANGUAGE sql SECURITY DEFINER;

-- Profiles: users can read own, instructors can read assigned learners, admins can read all
CREATE POLICY profiles_select ON profiles FOR SELECT USING (
    id = auth.uid() OR
    auth.user_role() = 'admin' OR
    (auth.user_role() = 'instructor' AND is_instructor_of(id))
);

CREATE POLICY profiles_update ON profiles FOR UPDATE USING (
    id = auth.uid() OR auth.user_role() = 'admin'
);

-- Courses: public read for published, instructors/admins can read all
CREATE POLICY courses_select ON courses FOR SELECT USING (
    status = 'published' OR
    auth.user_role() IN ('instructor', 'admin')
);

CREATE POLICY courses_insert ON courses FOR INSERT WITH CHECK (
    auth.user_role() IN ('instructor', 'admin')
);

CREATE POLICY courses_update ON courses FOR UPDATE USING (
    auth.user_role() IN ('instructor', 'admin')
);

-- User progress: own data only (instructors via function)
CREATE POLICY session_progress_select ON session_progress FOR SELECT USING (
    user_id = auth.uid() OR
    auth.user_role() = 'admin' OR
    is_instructor_of(user_id)
);

CREATE POLICY session_progress_insert ON session_progress FOR INSERT WITH CHECK (
    user_id = auth.uid()
);

CREATE POLICY session_progress_update ON session_progress FOR UPDATE USING (
    user_id = auth.uid()
);

-- Audio assets: own data, instructors can read assigned learners
CREATE POLICY audio_assets_select ON audio_assets FOR SELECT USING (
    user_id = auth.uid() OR
    auth.user_role() = 'admin' OR
    is_instructor_of(user_id)
);

CREATE POLICY audio_assets_insert ON audio_assets FOR INSERT WITH CHECK (
    user_id = auth.uid()
);

-- Messages: participants only
CREATE POLICY messages_select ON messages FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM chat_participants
        WHERE thread_id = messages.thread_id AND user_id = auth.uid()
    )
);

CREATE POLICY messages_insert ON messages FOR INSERT WITH CHECK (
    sender_id = auth.uid() AND
    EXISTS (
        SELECT 1 FROM chat_participants
        WHERE thread_id = messages.thread_id AND user_id = auth.uid()
    )
);

-- Call bookings: learners see own, instructors see assigned
CREATE POLICY bookings_select ON call_bookings FOR SELECT USING (
    learner_id = auth.uid() OR
    instructor_id = auth.uid() OR
    auth.user_role() = 'admin'
);

CREATE POLICY bookings_insert ON call_bookings FOR INSERT WITH CHECK (
    learner_id = auth.uid()
);

CREATE POLICY bookings_update ON call_bookings FOR UPDATE USING (
    learner_id = auth.uid() OR
    instructor_id = auth.uid() OR
    auth.user_role() = 'admin'
);

-- Submissions: learners see own, instructors see all pending and assigned
CREATE POLICY submissions_select ON submissions FOR SELECT USING (
    user_id = auth.uid() OR
    auth.user_role() = 'admin' OR
    (auth.user_role() = 'instructor' AND (status = 'pending' OR is_instructor_of(user_id)))
);

CREATE POLICY submissions_insert ON submissions FOR INSERT WITH CHECK (
    user_id = auth.uid()
);

CREATE POLICY submissions_update ON submissions FOR UPDATE USING (
    user_id = auth.uid() OR
    auth.user_role() IN ('instructor', 'admin')
);

-- Notifications: own only
CREATE POLICY notifications_select ON notifications FOR SELECT USING (
    user_id = auth.uid()
);

CREATE POLICY notifications_update ON notifications FOR UPDATE USING (
    user_id = auth.uid()
);

-- Events: own only (admins via direct query)
CREATE POLICY events_insert ON events FOR INSERT WITH CHECK (
    user_id = auth.uid()
);
```

---

## 6. Triggers & Functions

```sql
-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to tables with updated_at
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER courses_updated_at BEFORE UPDATE ON courses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER sessions_updated_at BEFORE UPDATE ON sessions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER user_settings_updated_at BEFORE UPDATE ON user_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Update streak on daily activity
CREATE OR REPLACE FUNCTION update_streak()
RETURNS TRIGGER AS $$
DECLARE
    last_date DATE;
    current_streak_val INTEGER;
BEGIN
    SELECT last_activity_date, current_streak INTO last_date, current_streak_val
    FROM streaks WHERE user_id = NEW.user_id;

    IF last_date IS NULL THEN
        -- First activity ever
        INSERT INTO streaks (user_id, current_streak, longest_streak, last_activity_date)
        VALUES (NEW.user_id, 1, 1, NEW.activity_date);
    ELSIF NEW.activity_date = last_date THEN
        -- Same day, no change
        NULL;
    ELSIF NEW.activity_date = last_date + 1 THEN
        -- Consecutive day
        UPDATE streaks SET
            current_streak = current_streak + 1,
            longest_streak = GREATEST(longest_streak, current_streak + 1),
            last_activity_date = NEW.activity_date,
            updated_at = NOW()
        WHERE user_id = NEW.user_id;
    ELSE
        -- Streak broken
        UPDATE streaks SET
            current_streak = 1,
            last_activity_date = NEW.activity_date,
            updated_at = NOW()
        WHERE user_id = NEW.user_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER daily_activity_streak AFTER INSERT ON daily_activity
    FOR EACH ROW EXECUTE FUNCTION update_streak();

-- Create direct chat thread when learner-instructor assignment is created
CREATE OR REPLACE FUNCTION create_chat_thread_on_assignment()
RETURNS TRIGGER AS $$
DECLARE
    thread_uuid UUID;
BEGIN
    -- Create thread
    INSERT INTO chat_threads (thread_type, created_by)
    VALUES ('direct', NEW.learner_id)
    RETURNING id INTO thread_uuid;

    -- Add participants
    INSERT INTO chat_participants (thread_id, user_id, role) VALUES
        (thread_uuid, NEW.learner_id, 'member'),
        (thread_uuid, NEW.instructor_id, 'admin');

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER assignment_create_chat AFTER INSERT ON learner_instructors
    FOR EACH ROW EXECUTE FUNCTION create_chat_thread_on_assignment();

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO profiles (id, email, full_name, role)
    VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'full_name', 'New User'), 'learner');

    INSERT INTO user_settings (user_id) VALUES (NEW.id);
    INSERT INTO streaks (user_id) VALUES (NEW.id);

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

---

## 7. Sample Data Seed

```sql
-- Seed phonemes (Arabic-native focus)
INSERT INTO phonemes (symbol, name, name_ar, category, description, common_errors_ar, tips) VALUES
('p', 'P sound', 'صوت P', 'consonant', 'Voiceless bilabial plosive', ARRAY['Confused with /b/', 'Not aspirated enough'], 'Push air strongly when lips open'),
('b', 'B sound', 'صوت B', 'consonant', 'Voiced bilabial plosive', ARRAY['Over-aspirated like /p/'], 'Vibrate vocal cords'),
('v', 'V sound', 'صوت V', 'consonant', 'Voiced labiodental fricative', ARRAY['Confused with /f/', 'Missing voicing'], 'Bite lower lip gently, vibrate'),
('f', 'F sound', 'صوت F', 'consonant', 'Voiceless labiodental fricative', ARRAY['Confused with /v/'], 'Bite lower lip, no vibration'),
('θ', 'TH (thin)', 'ث', 'consonant', 'Voiceless dental fricative', ARRAY['Replaced with /s/', 'Replaced with /t/'], 'Tongue between teeth, blow air'),
('ð', 'TH (this)', 'ذ', 'consonant', 'Voiced dental fricative', ARRAY['Replaced with /d/', 'Replaced with /z/'], 'Tongue between teeth, vibrate'),
('ɪ', 'Short I', 'i قصيرة', 'vowel', 'Near-close front unrounded vowel', ARRAY['Confused with /iː/'], 'Keep it short and relaxed'),
('iː', 'Long EE', 'ee طويلة', 'vowel', 'Close front unrounded vowel', ARRAY['Cut short'], 'Stretch the sound');

-- Seed achievements
INSERT INTO achievements (slug, name, name_ar, description, description_ar, category, points) VALUES
('first_lesson', 'First Steps', 'الخطوات الأولى', 'Complete your first lesson', 'أكمل درسك الأول', 'completion', 10),
('streak_7', 'Week Warrior', 'محارب الأسبوع', 'Maintain a 7-day streak', 'حافظ على سلسلة 7 أيام', 'streak', 50),
('streak_30', 'Monthly Master', 'سيد الشهر', 'Maintain a 30-day streak', 'حافظ على سلسلة 30 يوم', 'streak', 200),
('phoneme_mastery', 'Sound Champion', 'بطل الأصوات', 'Master 5 difficult sounds', 'أتقن 5 أصوات صعبة', 'pronunciation', 100),
('mission_complete', 'Mission Accomplished', 'المهمة أنجزت', 'Complete your first mission', 'أكمل مهمتك الأولى', 'completion', 30),
('interview_ready', 'Interview Ready', 'جاهز للمقابلة', 'Complete all interview modules', 'أكمل جميع وحدات المقابلة', 'completion', 500);

-- Seed interview questions
INSERT INTO interview_questions (category, question, question_ar, tips, difficulty) VALUES
('introduction', 'Tell me about yourself.', 'أخبرني عن نفسك.', 'Focus on professional background, key skills, and why you are here.', 1),
('introduction', 'What are your strengths?', 'ما هي نقاط قوتك؟', 'Choose 2-3 strengths relevant to the job with examples.', 1),
('introduction', 'What are your weaknesses?', 'ما هي نقاط ضعفك؟', 'Be honest but show how you are improving.', 2),
('experience', 'Describe a challenge you faced at work.', 'صف تحدياً واجهته في العمل.', 'Use the STAR method: Situation, Task, Action, Result.', 2),
('behavioral', 'How do you handle stress?', 'كيف تتعامل مع الضغط؟', 'Give specific examples of stress management techniques.', 2);
```
