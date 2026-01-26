# Voxa - Course Builder Ingestion Plan

**Version**: 1.0
**Date**: January 2026

---

## 1. Overview

The Course Builder enables instructors to create, edit, and publish course content without developer assistance. This document outlines the ingestion pipeline and CMS design.

---

## 2. Content Creation Workflow

### 2.1 High-Level Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                     CONTENT CREATION WORKFLOW                           │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│   ┌─────────────┐     ┌─────────────┐     ┌─────────────┐              │
│   │   CREATE    │────▶│    EDIT     │────▶│   PREVIEW   │              │
│   │   (Draft)   │     │   (CMS)     │     │   (App)     │              │
│   └─────────────┘     └─────────────┘     └──────┬──────┘              │
│                                                  │                      │
│                                                  ▼                      │
│                              ┌─────────────────────────────┐           │
│                              │        PUBLISH              │           │
│                              │   (Available to learners)   │           │
│                              └─────────────────────────────┘           │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Input Methods

| Method | Description | Best For |
|--------|-------------|----------|
| **Form-Based** | Fill in structured forms | Quick content creation |
| **Template Import** | Upload Google Doc/PDF | Bulk content from existing materials |
| **Copy Existing** | Duplicate and modify | Similar lessons |

---

## 3. Template System

### 3.1 Session Template Structure

Instructors can create sessions using a structured template:

```markdown
# Session: [Title]
## Arabic Title: [العنوان بالعربية]

### Learning Objectives
- Objective 1
- Objective 2

### Vocabulary
| Word | Arabic | Transliteration | Audio | Image |
|------|--------|-----------------|-------|-------|
| Hello | مرحبا | هيلو | [upload] | [upload] |
| Good morning | صباح الخير | قود مورننق | [upload] | [upload] |

### Lesson Content
[Main lesson text with visuals]

### Dialogue
**Speaker A:** Hello, how are you?
**Speaker B:** I'm fine, thank you.

### Exercises
1. Listen and repeat: "Hello"
2. Record yourself saying: "Good morning"
3. Fill in the blank: "Good ______"

### Quiz
1. What does "Hello" mean in Arabic?
   - [ ] صباح الخير
   - [x] مرحبا
   - [ ] شكراً

### Mission
**Task:** Send a greeting message to a colleague in English
**Submission:** Screenshot of WhatsApp message
**Example:** "Good morning! Hope you have a great day."
```

### 3.2 Google Doc Template

Instructors can use a Google Doc with this structure:

```
VOXA SESSION TEMPLATE
=====================

TITLE: Greetings at Work
TITLE_AR: التحيات في العمل
MODULE: Workplace Basics
ESTIMATED_MINUTES: 15

---

[VOCABULARY]
Hello | مرحبا | هيلو
Good morning | صباح الخير | قود مورننق
How are you | كيف حالك | هاو آر يو

---

[LESSON]
Today we will learn common workplace greetings.

[IMAGE: two-people-greeting.jpg]

When you meet someone at work in the morning, you can say:
- "Good morning"
- "Hello"
- "Hi"

[AUDIO: good-morning-native.mp3]

---

[DIALOGUE]
A: Good morning!
B: Good morning! How are you?
A: I'm fine, thank you. And you?
B: I'm good, thanks.

---

[EXERCISE: listen_repeat]
Listen and repeat: "Good morning"

[EXERCISE: record]
Record yourself saying: "Hello, how are you?"

---

[QUIZ]
Q: How do you greet someone in the morning?
* Hello
* Goodbye
* Thank you
ANSWER: Hello

---

[MISSION]
TITLE: Send a morning greeting
DESCRIPTION: Send a "Good morning" message in English to someone
TYPE: screenshot
EXAMPLE: "Good morning! Hope you have a great day."
```

---

## 4. Ingestion Pipeline

### 4.1 Document Processing

```
┌─────────────────────────────────────────────────────────────────────────┐
│                     DOCUMENT PROCESSING PIPELINE                        │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  1. UPLOAD                                                              │
│     ┌─────────────────────────────────────────────────────────────┐    │
│     │  Instructor uploads Google Doc, PDF, or uses form           │    │
│     └─────────────────────────────────────────────────────────────┘    │
│                              │                                          │
│                              ▼                                          │
│  2. PARSE                                                               │
│     ┌─────────────────────────────────────────────────────────────┐    │
│     │  Extract sections using markers: [VOCABULARY], [LESSON]...  │    │
│     │  Parse tables for vocabulary                                │    │
│     │  Identify media placeholders                                │    │
│     └─────────────────────────────────────────────────────────────┘    │
│                              │                                          │
│                              ▼                                          │
│  3. VALIDATE                                                            │
│     ┌─────────────────────────────────────────────────────────────┐    │
│     │  Check required fields present                              │    │
│     │  Validate Arabic translations                               │    │
│     │  Flag missing media                                         │    │
│     └─────────────────────────────────────────────────────────────┘    │
│                              │                                          │
│                              ▼                                          │
│  4. TRANSFORM                                                           │
│     ┌─────────────────────────────────────────────────────────────┐    │
│     │  Convert to database schema                                 │    │
│     │  Generate unit content JSON                                 │    │
│     │  Create SRS items for vocabulary                            │    │
│     └─────────────────────────────────────────────────────────────┘    │
│                              │                                          │
│                              ▼                                          │
│  5. ENRICH                                                              │
│     ┌─────────────────────────────────────────────────────────────┐    │
│     │  Upload media to storage                                    │    │
│     │  Generate audio for vocabulary (TTS if needed)              │    │
│     │  Create flashcard images                                    │    │
│     └─────────────────────────────────────────────────────────────┘    │
│                              │                                          │
│                              ▼                                          │
│  6. SAVE                                                                │
│     ┌─────────────────────────────────────────────────────────────┐    │
│     │  Insert into database as draft                              │    │
│     │  Create vocabulary entries                                  │    │
│     │  Create units with content JSON                             │    │
│     └─────────────────────────────────────────────────────────────┘    │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Content JSON Schema

Each unit stores its content as JSONB:

```json
{
  "type": "vocabulary",
  "items": [
    {
      "word": "Hello",
      "word_ar": "مرحبا",
      "transliteration": "هيلو",
      "phonetic": "/həˈloʊ/",
      "audio_url": "https://storage.../hello.mp3",
      "image_url": "https://storage.../hello.jpg",
      "example": "Hello, how are you?",
      "example_ar": "مرحبا، كيف حالك؟"
    }
  ]
}
```

```json
{
  "type": "dialogue",
  "speakers": ["A", "B"],
  "lines": [
    {
      "speaker": "A",
      "text": "Good morning!",
      "text_ar": "صباح الخير!",
      "audio_url": "https://storage.../line1.mp3"
    },
    {
      "speaker": "B",
      "text": "Good morning! How are you?",
      "text_ar": "صباح الخير! كيف حالك؟",
      "audio_url": "https://storage.../line2.mp3"
    }
  ]
}
```

```json
{
  "type": "exercise",
  "exercise_type": "record",
  "prompt": "Record yourself saying:",
  "prompt_ar": "سجل نفسك وأنت تقول:",
  "target_text": "Good morning, how are you?",
  "reference_audio_url": "https://storage.../reference.mp3"
}
```

---

## 5. CMS Interface Design

### 5.1 Course List View

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Course Builder                                    [+ New Course]       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ 📚 Workplace English Foundations              [PUBLISHED]        │   │
│  │    20 sessions | 42 learners enrolled                           │   │
│  │    [Edit] [Preview] [Analytics]                                 │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ 📚 Interview Preparation                      [DRAFT]           │   │
│  │    8 sessions | Not published                                   │   │
│  │    [Edit] [Preview] [Publish]                                   │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 5.2 Session Editor

```
┌─────────────────────────────────────────────────────────────────────────┐
│  ← Back to Course           Session 5: Greetings at Work               │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Title (EN): [Greetings at Work                              ]         │
│  Title (AR): [التحيات في العمل                                ]         │
│  Est. Time:  [15] minutes                                               │
│                                                                         │
│  ─────────────────────────────────────────────────────────────────     │
│                                                                         │
│  UNITS                                              [+ Add Unit]        │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ ≡  1. Vocabulary (5 words)                    [Edit] [Delete]  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ ≡  2. Lesson Content                          [Edit] [Delete]  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ ≡  3. Dialogue                                [Edit] [Delete]  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ ≡  4. Recording Exercise                      [Edit] [Delete]  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ ≡  5. Quiz (3 questions)                      [Edit] [Delete]  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  ─────────────────────────────────────────────────────────────────     │
│                                                                         │
│  [Save Draft]           [Preview in App]           [Publish Session]   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 5.3 Vocabulary Editor

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Vocabulary Unit                                         [+ Add Word]   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                                                                 │   │
│  │  Word:           [Hello                           ]            │   │
│  │  Arabic:         [مرحبا                           ]            │   │
│  │  Transliteration:[هيلو                            ]            │   │
│  │                                                                 │   │
│  │  Audio:          [Upload] hello.mp3 ✓                          │   │
│  │  Image:          [Upload] greeting.jpg ✓                       │   │
│  │                                                                 │   │
│  │  Example:        [Hello, how are you?             ]            │   │
│  │  Example (AR):   [مرحبا، كيف حالك؟                ]            │   │
│  │                                                                 │   │
│  │                                           [Delete Word]        │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─     │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  Word:           [Good morning                    ]            │   │
│  │  Arabic:         [صباح الخير                      ]            │   │
│  │  ...                                                           │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Auto-Generation Features

### 6.1 SRS Schedule Creation

When vocabulary is added, the system automatically:
1. Creates SRS items for each word
2. Sets initial review schedule
3. Links to phoneme training (if applicable)

### 6.2 Flashcard Generation

From vocabulary entries:
- Generate front/back flashcard views
- Include audio playback
- Add to SRS queue

### 6.3 Printable PDF Generation

For offline/classroom use:
- Vocabulary list with images
- Dialogue scripts
- Exercise worksheets
- Answer keys (instructor version)

---

## 7. Import from Existing Materials

### 7.1 Supported Formats

| Format | Support Level | Notes |
|--------|--------------|-------|
| Google Docs | Full | Direct API integration |
| DOCX | Full | Upload and parse |
| PDF | Partial | Text extraction, may lose formatting |
| Plain Text | Full | Simple marker-based parsing |
| CSV | Vocabulary only | For bulk vocabulary import |

### 7.2 Bulk Import Flow

```
1. Instructor uploads document
2. System detects format
3. Preview parsed content
4. Instructor reviews and corrects
5. Upload missing media
6. Save as draft
7. Review in app preview
8. Publish
```

---

## 8. Version Control

### 8.1 Draft/Published States

- **Draft**: Work in progress, not visible to learners
- **Published**: Live and available
- **Archived**: Hidden but preserved

### 8.2 Edit Published Content

When editing published content:
1. Create a new draft version
2. Edit without affecting live version
3. Preview changes
4. Publish to replace live version

### 8.3 Rollback

Keep last 5 versions for rollback if needed.

---

## 9. Implementation Priority

### MVP (Day 1)
- [ ] Form-based session creation
- [ ] Vocabulary editor
- [ ] Basic unit types (vocabulary, lesson, exercise)
- [ ] Draft/publish workflow
- [ ] Preview in app

### V1.1
- [ ] Google Doc import
- [ ] Quiz builder
- [ ] Mission editor
- [ ] Dialogue editor

### V1.2
- [ ] PDF export for printables
- [ ] Bulk vocabulary import (CSV)
- [ ] Version history
- [ ] Content duplication
