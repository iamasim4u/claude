# Voxa - Analytics & Event Taxonomy

**Version**: 1.0
**Date**: January 2026

---

## 1. Overview

This document defines the event taxonomy for tracking user behavior, learning outcomes, and business metrics in Voxa.

---

## 2. Event Categories

| Category | Description | Examples |
|----------|-------------|----------|
| **learning** | Core learning activities | lesson_completed, recording_made |
| **engagement** | App usage patterns | session_started, screen_viewed |
| **social** | Communication features | message_sent, call_completed |
| **progression** | Level/milestone changes | level_up, achievement_earned |
| **system** | Technical events | error_occurred, permission_granted |

---

## 3. Event Definitions

### 3.1 Learning Events

#### `lesson_started`
User begins a lesson/session.

```json
{
  "event_name": "lesson_started",
  "event_category": "learning",
  "properties": {
    "session_id": "uuid",
    "session_title": "Greetings at Work",
    "course_id": "uuid",
    "course_title": "Workplace English",
    "module_id": "uuid",
    "is_first_attempt": true,
    "source": "home_screen" // or "course_detail", "continue_button"
  }
}
```

#### `lesson_completed`
User completes a lesson/session.

```json
{
  "event_name": "lesson_completed",
  "event_category": "learning",
  "properties": {
    "session_id": "uuid",
    "session_title": "Greetings at Work",
    "course_id": "uuid",
    "duration_seconds": 480,
    "score": 85,
    "units_completed": 5,
    "recordings_made": 3,
    "is_first_completion": true
  }
}
```

#### `recording_made`
User records audio for pronunciation practice.

```json
{
  "event_name": "recording_made",
  "event_category": "learning",
  "properties": {
    "audio_asset_id": "uuid",
    "context": "pronunciation_gym", // or "lesson", "interview_mirror"
    "target_text": "Good morning",
    "duration_seconds": 2.5,
    "is_retake": false,
    "retake_number": 0
  }
}
```

#### `pronunciation_scored`
Pronunciation scoring completed.

```json
{
  "event_name": "pronunciation_scored",
  "event_category": "learning",
  "properties": {
    "audio_asset_id": "uuid",
    "overall_score": 78,
    "accuracy_score": 82,
    "fluency_score": 70,
    "phoneme_errors": ["θ", "v"],
    "feedback_shown": true,
    "target_text": "Good morning"
  }
}
```

#### `srs_review_completed`
Spaced repetition review session completed.

```json
{
  "event_name": "srs_review_completed",
  "event_category": "learning",
  "properties": {
    "items_reviewed": 15,
    "correct_count": 12,
    "incorrect_count": 3,
    "duration_seconds": 180,
    "item_types": {
      "vocabulary": 10,
      "phoneme": 5
    }
  }
}
```

#### `phoneme_drilled`
User practiced a specific phoneme.

```json
{
  "event_name": "phoneme_drilled",
  "event_category": "learning",
  "properties": {
    "phoneme_id": "uuid",
    "phoneme_symbol": "θ",
    "drill_type": "minimal_pairs", // or "shadowing", "isolated"
    "score": 65,
    "duration_seconds": 120,
    "attempts": 5
  }
}
```

#### `quiz_completed`
User completed a quiz.

```json
{
  "event_name": "quiz_completed",
  "event_category": "learning",
  "properties": {
    "session_id": "uuid",
    "quiz_id": "uuid",
    "score": 80,
    "correct_answers": 4,
    "total_questions": 5,
    "duration_seconds": 90,
    "is_retake": false
  }
}
```

### 3.2 Engagement Events

#### `app_opened`
App launched.

```json
{
  "event_name": "app_opened",
  "event_category": "engagement",
  "properties": {
    "source": "notification", // or "organic", "deep_link"
    "notification_type": "reminder", // if from notification
    "days_since_last_open": 1
  }
}
```

#### `session_started`
User session begins.

```json
{
  "event_name": "session_started",
  "event_category": "engagement",
  "properties": {
    "session_id": "app-session-uuid",
    "is_first_session": false,
    "app_version": "1.0.0",
    "platform": "android"
  }
}
```

#### `screen_viewed`
User views a screen.

```json
{
  "event_name": "screen_viewed",
  "event_category": "engagement",
  "properties": {
    "screen_name": "HomeScreen",
    "previous_screen": "LoginScreen",
    "time_on_previous_screen_seconds": 15
  }
}
```

#### `streak_maintained`
User maintained their streak.

```json
{
  "event_name": "streak_maintained",
  "event_category": "engagement",
  "properties": {
    "current_streak": 7,
    "longest_streak": 15,
    "activity_date": "2026-01-15"
  }
}
```

#### `streak_broken`
User's streak was broken.

```json
{
  "event_name": "streak_broken",
  "event_category": "engagement",
  "properties": {
    "previous_streak": 5,
    "longest_streak": 15,
    "days_inactive": 2
  }
}
```

### 3.3 Social/Communication Events

#### `message_sent`
User sent a chat message.

```json
{
  "event_name": "message_sent",
  "event_category": "social",
  "properties": {
    "thread_id": "uuid",
    "message_type": "text", // or "audio", "image"
    "recipient_role": "instructor",
    "message_length": 45,
    "is_voice_note": false,
    "voice_note_duration_seconds": null
  }
}
```

#### `call_booked`
User booked a call with instructor.

```json
{
  "event_name": "call_booked",
  "event_category": "social",
  "properties": {
    "booking_id": "uuid",
    "instructor_id": "uuid",
    "scheduled_date": "2026-01-20",
    "scheduled_time": "10:00",
    "duration_minutes": 15,
    "lead_time_hours": 48
  }
}
```

#### `call_completed`
Voice call completed.

```json
{
  "event_name": "call_completed",
  "event_category": "social",
  "properties": {
    "booking_id": "uuid",
    "actual_duration_minutes": 18,
    "scheduled_duration_minutes": 15,
    "started_on_time": true,
    "had_technical_issues": false
  }
}
```

### 3.4 Mission Events

#### `mission_started`
User began working on a mission.

```json
{
  "event_name": "mission_started",
  "event_category": "learning",
  "properties": {
    "mission_id": "uuid",
    "mission_title": "Send a greeting message",
    "session_id": "uuid",
    "days_until_due": 5
  }
}
```

#### `mission_submitted`
User submitted evidence for a mission.

```json
{
  "event_name": "mission_submitted",
  "event_category": "learning",
  "properties": {
    "mission_id": "uuid",
    "submission_id": "uuid",
    "submission_type": "screenshot", // or "text", "audio", "video"
    "is_retry": false,
    "retry_number": 0,
    "days_before_due": 2
  }
}
```

#### `mission_reviewed`
Instructor reviewed a mission submission.

```json
{
  "event_name": "mission_reviewed",
  "event_category": "learning",
  "properties": {
    "mission_id": "uuid",
    "submission_id": "uuid",
    "status": "approved", // or "needs_revision", "rejected"
    "score": 90,
    "review_time_hours": 4,
    "feedback_provided": true
  }
}
```

### 3.5 Progression Events

#### `level_up`
User advanced to next level.

```json
{
  "event_name": "level_up",
  "event_category": "progression",
  "properties": {
    "previous_level": "a0",
    "new_level": "a0_plus",
    "days_at_previous_level": 14,
    "lessons_completed": 12,
    "total_study_time_hours": 5.5
  }
}
```

#### `achievement_earned`
User earned an achievement.

```json
{
  "event_name": "achievement_earned",
  "event_category": "progression",
  "properties": {
    "achievement_id": "uuid",
    "achievement_slug": "streak_7",
    "achievement_name": "Week Warrior",
    "points": 50
  }
}
```

#### `course_completed`
User completed a course.

```json
{
  "event_name": "course_completed",
  "event_category": "progression",
  "properties": {
    "course_id": "uuid",
    "course_title": "Workplace English Foundations",
    "sessions_completed": 20,
    "total_duration_hours": 8.5,
    "final_score": 85,
    "days_to_complete": 45
  }
}
```

### 3.6 System Events

#### `error_occurred`
An error happened in the app.

```json
{
  "event_name": "error_occurred",
  "event_category": "system",
  "properties": {
    "error_type": "network_error", // or "recording_failed", "upload_failed"
    "error_message": "Request timeout",
    "screen_name": "SessionPlayerScreen",
    "action": "submit_recording",
    "recoverable": true
  }
}
```

#### `permission_granted`
User granted a permission.

```json
{
  "event_name": "permission_granted",
  "event_category": "system",
  "properties": {
    "permission_type": "microphone", // or "camera", "notifications"
    "context": "onboarding" // or "first_recording", "settings"
  }
}
```

---

## 4. User Properties

Track persistent user attributes:

```json
{
  "user_properties": {
    "user_id": "uuid",
    "role": "learner",
    "current_level": "a0_plus",
    "ui_language": "ar",
    "timezone": "Asia/Riyadh",
    "created_at": "2026-01-01T00:00:00Z",
    "days_since_signup": 15,
    "total_sessions": 45,
    "total_study_time_minutes": 450,
    "current_streak": 7,
    "longest_streak": 12,
    "courses_completed": 0,
    "instructor_id": "uuid"
  }
}
```

---

## 5. Dashboard Definitions

### 5.1 Learning Outcomes Dashboard

| Metric | Definition | Target |
|--------|------------|--------|
| A0→A1 Progression Rate | % of users reaching A1 within 8 weeks | 80% |
| Pronunciation Improvement | Avg score increase over 8 weeks | +30% |
| Mission Completion Rate | % of assigned missions completed | 70% |
| Weekly Active Learners | Users with ≥1 lesson in past 7 days | 50% |

### 5.2 Engagement Dashboard

| Metric | Definition | Target |
|--------|------------|--------|
| D1 Retention | % returning after 1 day | 60% |
| D7 Retention | % returning after 7 days | 40% |
| D30 Retention | % returning after 30 days | 25% |
| Avg Session Length | Time spent per app open | 12-18 min |
| Streak Distribution | Distribution of streak lengths | - |
| Lessons per Week | Avg lessons completed weekly | 5+ |

### 5.3 Instructor Dashboard

| Metric | Definition | Target |
|--------|------------|--------|
| Response Time | Avg time to reply to messages | <4 hrs |
| Call Utilization | % of available slots booked | 60% |
| Submission Review Time | Time to review missions | <24 hrs |
| At-Risk Learners | Inactive >7 days | Track |

---

## 6. Event Implementation

### 6.1 Mobile App (React Native)

```typescript
// services/analytics.ts
import { supabase } from './supabase';

interface EventProperties {
  [key: string]: any;
}

export const trackEvent = async (
  eventName: string,
  properties: EventProperties = {},
  category?: string
) => {
  const { data: { session } } = await supabase.auth.getSession();

  const event = {
    user_id: session?.user?.id,
    event_name: eventName,
    event_category: category,
    properties,
    device_info: {
      platform: Platform.OS,
      version: Constants.expoConfig?.version,
    },
    session_id: getSessionId(),
    created_at: new Date().toISOString(),
  };

  // Insert into Supabase
  await supabase.from('events').insert(event);
};

// Usage
trackEvent('lesson_completed', {
  session_id: 'uuid',
  duration_seconds: 480,
  score: 85,
}, 'learning');
```

### 6.2 Backend (FastAPI)

```python
# services/analytics.py
from datetime import datetime
from app.core.supabase import get_supabase

async def track_event(
    user_id: str,
    event_name: str,
    properties: dict = None,
    category: str = None
):
    supabase = get_supabase()

    event = {
        "user_id": user_id,
        "event_name": event_name,
        "event_category": category,
        "properties": properties or {},
        "created_at": datetime.utcnow().isoformat(),
    }

    supabase.table("events").insert(event).execute()
```

---

## 7. Privacy Considerations

1. **No PII in Properties**: Never include names, emails, or phone numbers in event properties
2. **Aggregation**: Report on aggregated data, not individual users
3. **Retention**: Delete raw events after 90 days, keep aggregates
4. **Opt-Out**: Respect user analytics opt-out preference
5. **Anonymization**: Use user IDs, not identifiable information
