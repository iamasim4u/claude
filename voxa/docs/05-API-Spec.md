# Voxa - API Specification

**Version**: 1.0
**Date**: January 2026

---

## 1. API Overview

Voxa uses two API layers:
1. **Supabase API** (PostgREST) - Direct database access with RLS
2. **FastAPI Service** - ML/Audio processing endpoints

### Base URLs
- **Supabase**: `https://<project>.supabase.co/rest/v1`
- **FastAPI**: `https://voxa-api.railway.app/api/v1`

### Authentication
All requests require a valid JWT token from Supabase Auth.

```
Authorization: Bearer <supabase_jwt_token>
```

---

## 2. Authentication Endpoints

### 2.1 Request OTP (Email)

```http
POST /auth/v1/otp
Content-Type: application/json

{
  "email": "user@example.com",
  "options": {
    "data": {
      "full_name": "Noor Ahmed"
    }
  }
}
```

**Response**: `200 OK`
```json
{
  "message_id": "abc123"
}
```

### 2.2 Verify OTP

```http
POST /auth/v1/verify
Content-Type: application/json

{
  "email": "user@example.com",
  "token": "123456",
  "type": "email"
}
```

**Response**: `200 OK`
```json
{
  "access_token": "eyJ...",
  "refresh_token": "abc...",
  "user": {
    "id": "uuid",
    "email": "user@example.com"
  }
}
```

### 2.3 Refresh Token

```http
POST /auth/v1/token?grant_type=refresh_token
Content-Type: application/json

{
  "refresh_token": "abc..."
}
```

### 2.4 Sign Out

```http
POST /auth/v1/logout
Authorization: Bearer <token>
```

---

## 3. Profile Endpoints

### 3.1 Get Current User Profile

```http
GET /rest/v1/profiles?id=eq.{user_id}&select=*
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
[{
  "id": "uuid",
  "email": "user@example.com",
  "full_name": "Noor Ahmed",
  "full_name_ar": "نور أحمد",
  "avatar_url": null,
  "role": "learner",
  "ui_language": "ar",
  "current_level": "a0",
  "timezone": "Asia/Riyadh",
  "is_active": true,
  "created_at": "2026-01-15T10:00:00Z"
}]
```

### 3.2 Update Profile

```http
PATCH /rest/v1/profiles?id=eq.{user_id}
Authorization: Bearer <token>
Content-Type: application/json
Prefer: return=representation

{
  "full_name": "Noor Ahmed",
  "full_name_ar": "نور أحمد",
  "ui_language": "ar",
  "timezone": "Asia/Riyadh"
}
```

### 3.3 Get User Settings

```http
GET /rest/v1/user_settings?user_id=eq.{user_id}&select=*
Authorization: Bearer <token>
```

### 3.4 Update User Settings

```http
PATCH /rest/v1/user_settings?user_id=eq.{user_id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "daily_goal_minutes": 15,
  "notifications_enabled": true,
  "reminder_time": "09:00"
}
```

### 3.5 Set User Goals

```http
POST /rest/v1/user_goals
Authorization: Bearer <token>
Content-Type: application/json

{
  "user_id": "uuid",
  "goal_type": "job",
  "priority": 1
}
```

---

## 4. Course & Content Endpoints

### 4.1 List Courses

```http
GET /rest/v1/courses?status=eq.published&select=*&order=sort_order
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
[{
  "id": "uuid",
  "slug": "workplace-english",
  "title": "Workplace English Foundations",
  "title_ar": "أساسيات الإنجليزية للعمل",
  "description": "...",
  "cover_image_url": "https://...",
  "target_level": "a0",
  "estimated_hours": 20,
  "status": "published"
}]
```

### 4.2 Get Course with Modules

```http
GET /rest/v1/courses?slug=eq.workplace-english&select=*,modules(*,sessions(*))
Authorization: Bearer <token>
```

### 4.3 Get Session with Units

```http
GET /rest/v1/sessions?id=eq.{session_id}&select=*,units(*)
Authorization: Bearer <token>
```

### 4.4 Get Unit Content

```http
GET /rest/v1/units?id=eq.{unit_id}&select=*
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
[{
  "id": "uuid",
  "session_id": "uuid",
  "unit_type": "vocabulary",
  "title": "Greetings",
  "content": {
    "items": [
      {
        "word": "Hello",
        "word_ar": "مرحبا",
        "transliteration": "هيلو",
        "audio_url": "https://...",
        "image_url": "https://..."
      }
    ]
  }
}]
```

### 4.5 Get Vocabulary for Session

```http
GET /rest/v1/vocabulary?session_id=eq.{session_id}&select=*
Authorization: Bearer <token>
```

### 4.6 Get Missions for Session

```http
GET /rest/v1/missions?session_id=eq.{session_id}&status=eq.published&select=*
Authorization: Bearer <token>
```

---

## 5. Progress & Learning Endpoints

### 5.1 Get User Enrollments

```http
GET /rest/v1/enrollments?user_id=eq.{user_id}&select=*,courses(*)
Authorization: Bearer <token>
```

### 5.2 Enroll in Course

```http
POST /rest/v1/enrollments
Authorization: Bearer <token>
Content-Type: application/json

{
  "user_id": "uuid",
  "course_id": "uuid"
}
```

### 5.3 Get Session Progress

```http
GET /rest/v1/session_progress?user_id=eq.{user_id}&select=*
Authorization: Bearer <token>
```

### 5.4 Update Session Progress

```http
POST /rest/v1/session_progress
Authorization: Bearer <token>
Content-Type: application/json
Prefer: return=representation

{
  "user_id": "uuid",
  "session_id": "uuid",
  "progress_percent": 50,
  "time_spent_seconds": 300
}
```

Or update existing:
```http
PATCH /rest/v1/session_progress?user_id=eq.{user_id}&session_id=eq.{session_id}
```

### 5.5 Complete Unit

```http
POST /rest/v1/unit_progress
Authorization: Bearer <token>
Content-Type: application/json

{
  "user_id": "uuid",
  "unit_id": "uuid",
  "completed_at": "2026-01-15T10:30:00Z",
  "score": 85,
  "attempts": 1,
  "data": {
    "answers": [...],
    "time_spent": 120
  }
}
```

### 5.6 Record Attempt

```http
POST /rest/v1/attempts
Authorization: Bearer <token>
Content-Type: application/json

{
  "user_id": "uuid",
  "activity_type": "pronunciation",
  "activity_id": "uuid",
  "score": 78,
  "time_spent_seconds": 45,
  "data": {
    "phoneme_results": {...}
  }
}
```

### 5.7 Get Streak

```http
GET /rest/v1/streaks?user_id=eq.{user_id}&select=*
Authorization: Bearer <token>
```

**Response**:
```json
[{
  "user_id": "uuid",
  "current_streak": 5,
  "longest_streak": 12,
  "last_activity_date": "2026-01-15"
}]
```

### 5.8 Log Daily Activity

```http
POST /rest/v1/daily_activity
Authorization: Bearer <token>
Content-Type: application/json
Prefer: return=representation

{
  "user_id": "uuid",
  "activity_date": "2026-01-15",
  "lessons_completed": 2,
  "exercises_completed": 5,
  "recordings_made": 3,
  "minutes_spent": 15
}
```

---

## 6. SRS (Spaced Repetition) Endpoints

### 6.1 Get Due Items

```http
GET /rest/v1/srs_items?user_id=eq.{user_id}&next_review_at=lte.{now}&select=*,vocabulary(*)&limit=20
Authorization: Bearer <token>
```

### 6.2 Record Review

```http
POST /rest/v1/srs_reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "srs_item_id": "uuid",
  "user_id": "uuid",
  "quality": 4,
  "response_time_ms": 2500
}
```

### 6.3 Update SRS Item (via FastAPI)

```http
POST /api/v1/srs/update
Authorization: Bearer <token>
Content-Type: application/json

{
  "srs_item_id": "uuid",
  "quality": 4
}
```

**Response**:
```json
{
  "srs_item_id": "uuid",
  "new_interval_days": 4,
  "next_review_at": "2026-01-19T10:00:00Z",
  "ease_factor": 2.6
}
```

---

## 7. Audio & Pronunciation Endpoints

### 7.1 Upload Audio Recording

```http
POST /storage/v1/object/audio-recordings/{user_id}/{filename}
Authorization: Bearer <token>
Content-Type: audio/webm

<binary audio data>
```

### 7.2 Create Audio Asset Record

```http
POST /rest/v1/audio_assets
Authorization: Bearer <token>
Content-Type: application/json

{
  "user_id": "uuid",
  "asset_type": "pronunciation",
  "reference_type": "vocabulary",
  "reference_id": "uuid",
  "storage_path": "audio-recordings/uuid/file.webm",
  "duration_seconds": 2.5,
  "expected_text": "Hello"
}
```

### 7.3 Request Pronunciation Scoring (FastAPI)

```http
POST /api/v1/audio/score
Authorization: Bearer <token>
Content-Type: application/json

{
  "audio_asset_id": "uuid",
  "expected_text": "Hello, how are you?",
  "target_phonemes": ["h", "əʊ", "aʊ"]
}
```

**Response**:
```json
{
  "audio_asset_id": "uuid",
  "transcript": "Hello, how are you?",
  "transcript_confidence": 0.95,
  "overall_score": 82,
  "accuracy_score": 85,
  "fluency_score": 78,
  "completeness_score": 100,
  "phoneme_results": {
    "h": {"score": 90, "status": "correct"},
    "əʊ": {"score": 75, "status": "needs_work", "error_type": "substitution"},
    "aʊ": {"score": 80, "status": "acceptable"}
  },
  "feedback": "Good job! Focus on the 'o' sound in 'hello' - keep it longer.",
  "feedback_ar": "عمل جيد! ركز على صوت 'o' في 'hello' - اجعله أطول."
}
```

### 7.4 Get Phoneme Mastery

```http
GET /rest/v1/phoneme_scores?user_id=eq.{user_id}&select=*,phonemes(*)
Authorization: Bearer <token>
```

### 7.5 Get Phonemes Reference

```http
GET /rest/v1/phonemes?select=*&order=sort_order
Authorization: Bearer <token>
```

### 7.6 Batch Transcribe (FastAPI)

```http
POST /api/v1/audio/transcribe
Authorization: Bearer <token>
Content-Type: application/json

{
  "audio_urls": [
    "https://storage.../file1.webm",
    "https://storage.../file2.webm"
  ]
}
```

---

## 8. Video & Interview Endpoints

### 8.1 Upload Video Recording

```http
POST /storage/v1/object/video-recordings/{user_id}/{filename}
Authorization: Bearer <token>
Content-Type: video/mp4

<binary video data>
```

### 8.2 Create Video Asset Record

```http
POST /rest/v1/video_assets
Authorization: Bearer <token>
Content-Type: application/json

{
  "user_id": "uuid",
  "asset_type": "interview",
  "reference_type": "interview_question",
  "reference_id": "uuid",
  "storage_path": "video-recordings/uuid/file.mp4",
  "duration_seconds": 65.5,
  "is_uploaded": true
}
```

### 8.3 Get Interview Questions

```http
GET /rest/v1/interview_questions?status=eq.published&select=*&order=difficulty,sort_order
Authorization: Bearer <token>
```

### 8.4 Analyze Interview Recording (FastAPI)

```http
POST /api/v1/interview/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
  "video_asset_id": "uuid"
}
```

**Response**:
```json
{
  "video_asset_id": "uuid",
  "analysis": {
    "duration_seconds": 65.5,
    "speaking_time_percent": 85,
    "pause_count": 3,
    "average_pause_seconds": 1.2,
    "filler_words": {
      "um": 4,
      "uh": 2,
      "like": 1
    },
    "words_per_minute": 120,
    "clarity_score": 75,
    "structure_score": 70,
    "confidence_score": 65
  },
  "feedback": "Good pace! Try to reduce filler words - pause silently instead of saying 'um'.",
  "feedback_ar": "إيقاع جيد! حاول تقليل كلمات الحشو - توقف بصمت بدلاً من قول 'um'."
}
```

---

## 9. Mission & Submission Endpoints

### 9.1 Get Active Missions

```http
GET /rest/v1/missions?session_id=in.({enrolled_session_ids})&status=eq.published&select=*
Authorization: Bearer <token>
```

### 9.2 Submit Mission

```http
POST /rest/v1/submissions
Authorization: Bearer <token>
Content-Type: application/json
Prefer: return=representation

{
  "mission_id": "uuid",
  "user_id": "uuid",
  "status": "pending"
}
```

### 9.3 Add Submission Asset

```http
POST /rest/v1/submission_assets
Authorization: Bearer <token>
Content-Type: application/json

{
  "submission_id": "uuid",
  "asset_type": "text",
  "content": "Good morning! Hope you have a great day."
}
```

Or for file:
```json
{
  "submission_id": "uuid",
  "asset_type": "image",
  "storage_path": "user-uploads/uuid/screenshot.jpg",
  "mime_type": "image/jpeg"
}
```

### 9.4 Get User Submissions

```http
GET /rest/v1/submissions?user_id=eq.{user_id}&select=*,missions(*),submission_assets(*)&order=created_at.desc
Authorization: Bearer <token>
```

### 9.5 Review Submission (Instructor)

```http
PATCH /rest/v1/submissions?id=eq.{submission_id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "approved",
  "reviewed_at": "2026-01-15T14:00:00Z",
  "reviewed_by": "instructor_uuid",
  "score": 90,
  "feedback": "Excellent! Very professional greeting.",
  "feedback_ar": "ممتاز! تحية احترافية جداً."
}
```

### 9.6 Get Pending Submissions (Instructor)

```http
GET /rest/v1/submissions?status=eq.pending&select=*,profiles!user_id(*),missions(*),submission_assets(*)&order=submitted_at
Authorization: Bearer <token>
```

---

## 10. Chat & Communication Endpoints

### 10.1 Get User's Chat Threads

```http
GET /rest/v1/chat_participants?user_id=eq.{user_id}&select=*,chat_threads(*,messages(id,content,created_at,sender_id).order(created_at.desc).limit(1))
Authorization: Bearer <token>
```

### 10.2 Get Thread Messages

```http
GET /rest/v1/messages?thread_id=eq.{thread_id}&select=*,profiles!sender_id(full_name,avatar_url)&order=created_at.desc&limit=50
Authorization: Bearer <token>
```

### 10.3 Send Message

```http
POST /rest/v1/messages
Authorization: Bearer <token>
Content-Type: application/json
Prefer: return=representation

{
  "thread_id": "uuid",
  "sender_id": "uuid",
  "message_type": "text",
  "content": "Thank you for the feedback!"
}
```

### 10.4 Send Voice Note

```http
POST /rest/v1/messages
Authorization: Bearer <token>
Content-Type: application/json

{
  "thread_id": "uuid",
  "sender_id": "uuid",
  "message_type": "audio",
  "media_url": "https://storage.../voice-note.webm",
  "media_duration_seconds": 8.5
}
```

### 10.5 Mark Messages as Read

```http
POST /rest/v1/message_reads
Authorization: Bearer <token>
Content-Type: application/json

{
  "message_id": "uuid",
  "user_id": "uuid"
}
```

### 10.6 Subscribe to Thread (Realtime)

```javascript
// Client-side code
const channel = supabase
  .channel('thread:uuid')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'messages',
    filter: 'thread_id=eq.uuid'
  }, (payload) => {
    console.log('New message:', payload.new)
  })
  .subscribe()
```

---

## 11. Call Booking Endpoints

### 11.1 Get Instructor Availability

```http
GET /rest/v1/instructor_availability?instructor_id=eq.{instructor_id}&is_active=eq.true&select=*
Authorization: Bearer <token>
```

### 11.2 Get Booked Slots

```http
GET /rest/v1/call_bookings?instructor_id=eq.{instructor_id}&scheduled_at=gte.{start_date}&scheduled_at=lte.{end_date}&status=in.(pending,confirmed)&select=scheduled_at,duration_minutes
Authorization: Bearer <token>
```

### 11.3 Book a Call

```http
POST /rest/v1/call_bookings
Authorization: Bearer <token>
Content-Type: application/json
Prefer: return=representation

{
  "learner_id": "uuid",
  "instructor_id": "uuid",
  "scheduled_at": "2026-01-16T10:00:00+03:00",
  "duration_minutes": 15,
  "notes": "I want to practice interview questions"
}
```

### 11.4 Generate Jitsi Room (FastAPI)

```http
POST /api/v1/calls/create-room
Authorization: Bearer <token>
Content-Type: application/json

{
  "booking_id": "uuid"
}
```

**Response**:
```json
{
  "booking_id": "uuid",
  "jitsi_room_id": "voxa-session-abc123",
  "jitsi_room_url": "https://meet.jit.si/voxa-session-abc123"
}
```

### 11.5 Cancel Booking

```http
PATCH /rest/v1/call_bookings?id=eq.{booking_id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "cancelled"
}
```

### 11.6 Complete Call (Instructor)

```http
PATCH /rest/v1/call_bookings?id=eq.{booking_id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "completed",
  "completed_at": "2026-01-16T10:18:00+03:00",
  "instructor_notes": "Practiced greetings. Good progress on /th/ sound."
}
```

---

## 12. Notification Endpoints

### 12.1 Get Notifications

```http
GET /rest/v1/notifications?user_id=eq.{user_id}&select=*&order=created_at.desc&limit=50
Authorization: Bearer <token>
```

### 12.2 Mark as Read

```http
PATCH /rest/v1/notifications?id=eq.{notification_id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "is_read": true,
  "read_at": "2026-01-15T10:00:00Z"
}
```

### 12.3 Mark All as Read

```http
PATCH /rest/v1/notifications?user_id=eq.{user_id}&is_read=eq.false
Authorization: Bearer <token>
Content-Type: application/json

{
  "is_read": true,
  "read_at": "2026-01-15T10:00:00Z"
}
```

### 12.4 Get Unread Count

```http
GET /rest/v1/notifications?user_id=eq.{user_id}&is_read=eq.false&select=count
Authorization: Bearer <token>
Prefer: count=exact
```

---

## 13. Instructor Dashboard Endpoints

### 13.1 Get Assigned Learners

```http
GET /rest/v1/learner_instructors?instructor_id=eq.{instructor_id}&select=*,profiles!learner_id(*,streaks(*),enrollments(progress_percent))
Authorization: Bearer <token>
```

### 13.2 Get At-Risk Learners

```http
GET /rest/v1/profiles?role=eq.learner&select=*,daily_activity!inner(*)&daily_activity.activity_date=lt.{7_days_ago}
Authorization: Bearer <token>
```

### 13.3 Get Learner Detail

```http
GET /rest/v1/profiles?id=eq.{learner_id}&select=*,user_goals(*),streaks(*),enrollments(*,courses(*)),phoneme_scores(*,phonemes(*)),session_progress(*)
Authorization: Bearer <token>
```

### 13.4 Add Instructor Note

```http
POST /rest/v1/instructor_notes
Authorization: Bearer <token>
Content-Type: application/json

{
  "instructor_id": "uuid",
  "learner_id": "uuid",
  "note": "Struggling with /v/ sound. Assigned extra drills.",
  "note_type": "progress"
}
```

### 13.5 Send Broadcast Message

```http
POST /api/v1/broadcast
Authorization: Bearer <token>
Content-Type: application/json

{
  "instructor_id": "uuid",
  "title": "New Module Available!",
  "title_ar": "وحدة جديدة متاحة!",
  "body": "Check out the new Interview Prep module.",
  "body_ar": "اطلع على وحدة التحضير للمقابلات الجديدة."
}
```

---

## 14. Admin Endpoints

### 14.1 List All Users

```http
GET /rest/v1/profiles?select=*&order=created_at.desc
Authorization: Bearer <token>
```

### 14.2 Update User Role

```http
PATCH /rest/v1/profiles?id=eq.{user_id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "role": "instructor"
}
```

### 14.3 Assign Learner to Instructor

```http
POST /rest/v1/learner_instructors
Authorization: Bearer <token>
Content-Type: application/json

{
  "learner_id": "uuid",
  "instructor_id": "uuid",
  "is_primary": true
}
```

### 14.4 Course Management (CRUD)

```http
POST /rest/v1/courses
Authorization: Bearer <token>
Content-Type: application/json

{
  "slug": "interview-prep",
  "title": "Interview Preparation",
  "title_ar": "التحضير للمقابلات",
  "description": "...",
  "target_level": "a1",
  "status": "draft",
  "created_by": "uuid"
}
```

---

## 15. Analytics & Events Endpoints

### 15.1 Track Event

```http
POST /rest/v1/events
Authorization: Bearer <token>
Content-Type: application/json

{
  "user_id": "uuid",
  "event_name": "lesson_completed",
  "event_category": "learning",
  "properties": {
    "session_id": "uuid",
    "score": 85,
    "time_spent": 300
  },
  "session_id": "app-session-123"
}
```

### 15.2 Get User Achievements

```http
GET /rest/v1/user_achievements?user_id=eq.{user_id}&select=*,achievements(*)
Authorization: Bearer <token>
```

### 15.3 Get Progress Snapshot

```http
GET /rest/v1/progress_snapshots?user_id=eq.{user_id}&select=*&order=snapshot_date.desc&limit=30
Authorization: Bearer <token>
```

---

## 16. OpenAPI Skeleton

```yaml
openapi: 3.0.3
info:
  title: Voxa API
  description: API for Voxa Language Learning Platform
  version: 1.0.0
  contact:
    name: Voxa Support
    email: support@voxa.app

servers:
  - url: https://voxa-api.railway.app/api/v1
    description: FastAPI Service (ML/Audio)
  - url: https://{project}.supabase.co/rest/v1
    description: Supabase REST API

components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT

  schemas:
    Profile:
      type: object
      properties:
        id:
          type: string
          format: uuid
        email:
          type: string
          format: email
        full_name:
          type: string
        full_name_ar:
          type: string
        role:
          type: string
          enum: [learner, instructor, admin]
        ui_language:
          type: string
          enum: [en, ar]
        current_level:
          type: string
          enum: [a0, a0_plus, a1, a1_plus, a2, a2_plus, b1]

    Course:
      type: object
      properties:
        id:
          type: string
          format: uuid
        slug:
          type: string
        title:
          type: string
        title_ar:
          type: string
        description:
          type: string
        target_level:
          type: string
        status:
          type: string
          enum: [draft, published, archived]

    AudioScoreRequest:
      type: object
      required:
        - audio_asset_id
        - expected_text
      properties:
        audio_asset_id:
          type: string
          format: uuid
        expected_text:
          type: string
        target_phonemes:
          type: array
          items:
            type: string

    AudioScoreResponse:
      type: object
      properties:
        audio_asset_id:
          type: string
          format: uuid
        transcript:
          type: string
        overall_score:
          type: integer
          minimum: 0
          maximum: 100
        phoneme_results:
          type: object
        feedback:
          type: string
        feedback_ar:
          type: string

    Message:
      type: object
      properties:
        id:
          type: string
          format: uuid
        thread_id:
          type: string
          format: uuid
        sender_id:
          type: string
          format: uuid
        message_type:
          type: string
          enum: [text, audio, image, file, system]
        content:
          type: string
        created_at:
          type: string
          format: date-time

    Error:
      type: object
      properties:
        error:
          type: string
        message:
          type: string
        code:
          type: string

security:
  - bearerAuth: []

paths:
  /audio/score:
    post:
      summary: Score pronunciation recording
      tags:
        - Audio Processing
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/AudioScoreRequest'
      responses:
        '200':
          description: Scoring results
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/AudioScoreResponse'
        '400':
          description: Invalid request
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '401':
          description: Unauthorized

  /audio/transcribe:
    post:
      summary: Transcribe audio file
      tags:
        - Audio Processing
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                audio_url:
                  type: string
                  format: uri
      responses:
        '200':
          description: Transcription result
          content:
            application/json:
              schema:
                type: object
                properties:
                  transcript:
                    type: string
                  confidence:
                    type: number
                  words:
                    type: array
                    items:
                      type: object

  /interview/analyze:
    post:
      summary: Analyze interview recording
      tags:
        - Video Processing
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                video_asset_id:
                  type: string
                  format: uuid
      responses:
        '200':
          description: Analysis results

  /srs/update:
    post:
      summary: Update SRS item after review
      tags:
        - Spaced Repetition
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                srs_item_id:
                  type: string
                  format: uuid
                quality:
                  type: integer
                  minimum: 0
                  maximum: 5
      responses:
        '200':
          description: Updated SRS item

  /calls/create-room:
    post:
      summary: Create Jitsi room for booking
      tags:
        - Calls
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                booking_id:
                  type: string
                  format: uuid
      responses:
        '200':
          description: Room created
          content:
            application/json:
              schema:
                type: object
                properties:
                  jitsi_room_url:
                    type: string
                    format: uri

  /broadcast:
    post:
      summary: Send broadcast notification to learners
      tags:
        - Notifications
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                instructor_id:
                  type: string
                  format: uuid
                title:
                  type: string
                title_ar:
                  type: string
                body:
                  type: string
                body_ar:
                  type: string
      responses:
        '200':
          description: Broadcast sent
```

---

## 17. Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `AUTH_INVALID_TOKEN` | 401 | Invalid or expired JWT |
| `AUTH_MISSING_TOKEN` | 401 | No authorization header |
| `AUTH_INSUFFICIENT_ROLE` | 403 | User lacks required role |
| `RESOURCE_NOT_FOUND` | 404 | Requested resource not found |
| `VALIDATION_ERROR` | 400 | Invalid request body |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |
| `AUDIO_PROCESSING_FAILED` | 500 | Audio processing error |
| `STORAGE_UPLOAD_FAILED` | 500 | File upload error |
| `BOOKING_SLOT_TAKEN` | 409 | Time slot already booked |
| `MISSION_ALREADY_SUBMITTED` | 409 | Duplicate submission |

---

## 18. Rate Limits

| Endpoint Category | Limit | Window |
|-------------------|-------|--------|
| Authentication | 10 | 1 minute |
| Read operations | 100 | 1 minute |
| Write operations | 30 | 1 minute |
| Audio upload | 10 | 1 minute |
| Audio processing | 5 | 1 minute |
| Video upload | 3 | 1 minute |
