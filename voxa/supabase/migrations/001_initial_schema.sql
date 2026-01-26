-- Voxa Database Schema Migration
-- Version: 001 - Initial Schema
-- Date: 2026-01

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- ENUM TYPES
-- ============================================

CREATE TYPE user_role AS ENUM ('learner', 'instructor', 'admin');
CREATE TYPE language_code AS ENUM ('en', 'ar');
CREATE TYPE proficiency_level AS ENUM ('a0', 'a0_plus', 'a1', 'a1_plus', 'a2', 'a2_plus', 'b1');
CREATE TYPE content_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE submission_status AS ENUM ('pending', 'approved', 'needs_revision', 'rejected');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'completed', 'cancelled');
CREATE TYPE srs_status AS ENUM ('new', 'learning', 'review', 'graduated');

-- ============================================
-- CORE USER TABLES
-- ============================================

-- Profiles (extends Supabase auth.users)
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

-- User goals
CREATE TABLE user_goals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    goal_type TEXT NOT NULL,
    priority INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, goal_type)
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

-- ============================================
-- COURSE & CONTENT TABLES
-- ============================================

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

-- Modules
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

-- Sessions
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
    is_gate BOOLEAN DEFAULT false,
    status content_status DEFAULT 'draft',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(module_id, slug)
);

-- Units
CREATE TABLE units (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
    unit_type TEXT NOT NULL,
    title TEXT,
    title_ar TEXT,
    sort_order INTEGER DEFAULT 0,
    content JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Vocabulary
CREATE TABLE vocabulary (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES sessions(id) ON DELETE SET NULL,
    word TEXT NOT NULL,
    word_ar TEXT NOT NULL,
    transliteration TEXT,
    phonetic TEXT,
    part_of_speech TEXT,
    example_sentence TEXT,
    example_sentence_ar TEXT,
    audio_url TEXT,
    image_url TEXT,
    difficulty INTEGER DEFAULT 1,
    tags TEXT[],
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
    instructions JSONB,
    example TEXT,
    submission_type TEXT NOT NULL,
    rubric JSONB,
    points INTEGER DEFAULT 10,
    deadline_days INTEGER DEFAULT 7,
    sort_order INTEGER DEFAULT 0,
    status content_status DEFAULT 'draft',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- PROGRESS TABLES
-- ============================================

-- Enrollments
CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    progress_percent INTEGER DEFAULT 0,
    UNIQUE(user_id, course_id)
);

-- Session progress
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

-- Daily activity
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

-- SRS items
CREATE TABLE srs_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    item_type TEXT NOT NULL,
    item_id UUID NOT NULL,
    status srs_status DEFAULT 'new',
    ease_factor DECIMAL(3,2) DEFAULT 2.5,
    interval_days INTEGER DEFAULT 1,
    repetitions INTEGER DEFAULT 0,
    next_review_at TIMESTAMPTZ DEFAULT NOW(),
    last_review_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, item_type, item_id)
);

-- ============================================
-- AUDIO & PRONUNCIATION TABLES
-- ============================================

-- Audio assets
CREATE TABLE audio_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    asset_type TEXT NOT NULL,
    reference_type TEXT,
    reference_id UUID,
    storage_path TEXT NOT NULL,
    duration_seconds DECIMAL(8,2),
    file_size_bytes INTEGER,
    mime_type TEXT DEFAULT 'audio/webm',
    transcript TEXT,
    transcript_confidence DECIMAL(4,3),
    expected_text TEXT,
    is_processed BOOLEAN DEFAULT false,
    processing_error TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Phonemes reference
CREATE TABLE phonemes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    symbol TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    name_ar TEXT,
    category TEXT NOT NULL,
    description TEXT,
    description_ar TEXT,
    mouth_position_image_url TEXT,
    audio_example_url TEXT,
    common_errors_ar TEXT[],
    tips TEXT,
    tips_ar TEXT,
    sort_order INTEGER DEFAULT 0
);

-- Phoneme scores
CREATE TABLE phoneme_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    phoneme_id UUID NOT NULL REFERENCES phonemes(id) ON DELETE CASCADE,
    mastery_score INTEGER DEFAULT 0,
    total_attempts INTEGER DEFAULT 0,
    successful_attempts INTEGER DEFAULT 0,
    last_practiced_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, phoneme_id)
);

-- ============================================
-- COMMUNICATION TABLES
-- ============================================

-- Chat threads
CREATE TABLE chat_threads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    thread_type TEXT NOT NULL DEFAULT 'direct',
    title TEXT,
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Chat participants
CREATE TABLE chat_participants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    thread_id UUID NOT NULL REFERENCES chat_threads(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    role TEXT DEFAULT 'member',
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
    message_type TEXT DEFAULT 'text',
    content TEXT,
    media_url TEXT,
    media_duration_seconds DECIMAL(8,2),
    reply_to_id UUID REFERENCES messages(id),
    is_edited BOOLEAN DEFAULT false,
    is_deleted BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Call bookings
CREATE TABLE call_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    learner_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    instructor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    scheduled_at TIMESTAMPTZ NOT NULL,
    duration_minutes INTEGER DEFAULT 15,
    status booking_status DEFAULT 'pending',
    notes TEXT,
    jitsi_room_id TEXT,
    jitsi_room_url TEXT,
    completed_at TIMESTAMPTZ,
    instructor_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    title_ar TEXT,
    body TEXT,
    body_ar TEXT,
    data JSONB,
    is_read BOOLEAN DEFAULT false,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- SUBMISSIONS TABLES
-- ============================================

-- Submissions
CREATE TABLE submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    mission_id UUID NOT NULL REFERENCES missions(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    status submission_status DEFAULT 'pending',
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ,
    reviewed_by UUID REFERENCES profiles(id),
    score INTEGER,
    rubric_scores JSONB,
    feedback TEXT,
    feedback_ar TEXT,
    retry_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Submission assets
CREATE TABLE submission_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    submission_id UUID NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
    asset_type TEXT NOT NULL,
    content TEXT,
    storage_path TEXT,
    file_size_bytes INTEGER,
    mime_type TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ANALYTICS TABLES
-- ============================================

-- Events
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    event_name TEXT NOT NULL,
    event_category TEXT,
    properties JSONB DEFAULT '{}',
    device_info JSONB,
    session_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_enrollments_user ON enrollments(user_id);
CREATE INDEX idx_session_progress_user ON session_progress(user_id);
CREATE INDEX idx_srs_items_user_review ON srs_items(user_id, next_review_at);
CREATE INDEX idx_audio_assets_user ON audio_assets(user_id);
CREATE INDEX idx_phoneme_scores_user ON phoneme_scores(user_id);
CREATE INDEX idx_messages_thread ON messages(thread_id, created_at DESC);
CREATE INDEX idx_notifications_user ON notifications(user_id, created_at DESC);
CREATE INDEX idx_events_user ON events(user_id, created_at DESC);
CREATE INDEX idx_daily_activity_user ON daily_activity(user_id, activity_date DESC);

-- ============================================
-- TRIGGERS
-- ============================================

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER courses_updated_at BEFORE UPDATE ON courses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER sessions_updated_at BEFORE UPDATE ON sessions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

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

-- ============================================
-- SEED DATA
-- ============================================

-- Seed phonemes
INSERT INTO phonemes (symbol, name, name_ar, category, description, common_errors_ar, tips) VALUES
('p', 'P sound', 'صوت P', 'consonant', 'Voiceless bilabial plosive', ARRAY['Confused with /b/', 'Not aspirated enough'], 'Push air strongly when lips open'),
('b', 'B sound', 'صوت B', 'consonant', 'Voiced bilabial plosive', ARRAY['Over-aspirated like /p/'], 'Vibrate vocal cords'),
('v', 'V sound', 'صوت V', 'consonant', 'Voiced labiodental fricative', ARRAY['Confused with /f/', 'Missing voicing'], 'Bite lower lip gently, vibrate'),
('f', 'F sound', 'صوت F', 'consonant', 'Voiceless labiodental fricative', ARRAY['Confused with /v/'], 'Bite lower lip, no vibration'),
('θ', 'TH (thin)', 'ث', 'consonant', 'Voiceless dental fricative', ARRAY['Replaced with /s/', 'Replaced with /t/'], 'Tongue between teeth, blow air'),
('ð', 'TH (this)', 'ذ', 'consonant', 'Voiced dental fricative', ARRAY['Replaced with /d/', 'Replaced with /z/'], 'Tongue between teeth, vibrate'),
('ɪ', 'Short I', 'i قصيرة', 'vowel', 'Near-close front unrounded vowel', ARRAY['Confused with /iː/'], 'Keep it short and relaxed'),
('iː', 'Long EE', 'ee طويلة', 'vowel', 'Close front unrounded vowel', ARRAY['Cut short'], 'Stretch the sound');
