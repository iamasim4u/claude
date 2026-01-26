# Voxa - Security & Privacy Checklist

**Version**: 1.0
**Date**: January 2026

---

## 1. Data Privacy

### 1.1 Consent Management

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Audio recording consent | Required | Explicit opt-in during onboarding |
| Video recording consent | Required | Per-recording consent prompt |
| Data processing consent | Required | Terms acceptance during signup |
| Analytics opt-out | Optional | Settings toggle |
| Marketing communications | Optional | Email preferences |

#### Implementation
- [ ] Consent modal for microphone access with clear explanation
- [ ] Per-video recording consent in Interview Mirror
- [ ] Privacy policy acceptance checkbox during signup
- [ ] Consent audit log in database
- [ ] Easy consent withdrawal mechanism

### 1.2 Data Retention

| Data Type | Retention Period | Deletion Trigger |
|-----------|------------------|------------------|
| Audio recordings | 90 days | Auto-delete or user request |
| Video recordings | 30 days | Auto-delete or user request |
| Chat messages | Account lifetime | Account deletion |
| Learning progress | Account lifetime | Account deletion |
| Analytics events | 90 days raw, aggregates kept | Auto-delete |

#### Implementation
- [ ] Automated retention policy enforcement
- [ ] Data export functionality (GDPR compliance)
- [ ] Account deletion with all data purge
- [ ] Retention period visible in privacy settings

### 1.3 Data Export

Users can request export of:
- Profile information
- Learning progress
- Chat history
- Audio recordings (if still available)

#### Implementation
- [ ] Export request button in settings
- [ ] JSON + ZIP file generation
- [ ] Email notification when ready
- [ ] 7-day download window

### 1.4 Data Deletion

Users can request:
- Individual recording deletion
- Chat history deletion
- Full account deletion

#### Implementation
- [ ] Delete buttons for individual items
- [ ] Account deletion with 14-day grace period
- [ ] Cascade deletion to all related data
- [ ] Confirmation via email

---

## 2. Authentication Security

### 2.1 Email OTP

| Requirement | Status | Notes |
|-------------|--------|-------|
| OTP expiration | 10 minutes | Configurable |
| OTP length | 6 digits | Standard |
| Rate limiting | 5 requests/hour | Per email |
| Brute force protection | 5 attempts, then lockout | 15-minute lockout |

#### Implementation
- [ ] Supabase Auth configuration
- [ ] Rate limiting middleware
- [ ] Failed attempt tracking
- [ ] Account lockout notification

### 2.2 Session Management

| Requirement | Implementation |
|-------------|----------------|
| Token storage | Expo SecureStore (encrypted) |
| Token refresh | Automatic via Supabase |
| Session timeout | 7 days inactive |
| Multiple devices | Allowed, sessions visible |
| Force logout | Remote session invalidation |

#### Implementation
- [ ] SecureStore for token persistence
- [ ] Auto-refresh token logic
- [ ] Session list in profile settings
- [ ] "Sign out all devices" button

### 2.3 Role-Based Access

| Role | Permissions |
|------|-------------|
| Learner | Own data only, enrolled courses |
| Instructor | Assigned learners, own courses, submissions |
| Admin | All data, user management, system config |

#### Implementation
- [ ] RLS policies in Supabase
- [ ] Role claim in JWT
- [ ] API endpoint authorization
- [ ] UI element visibility by role

---

## 3. Data Encryption

### 3.1 In Transit

| Channel | Encryption |
|---------|------------|
| API calls | TLS 1.3 |
| WebSocket (chat) | WSS (TLS) |
| File uploads | HTTPS |
| Jitsi calls | SRTP (Jitsi default) |

#### Implementation
- [ ] HTTPS-only API endpoints
- [ ] HSTS header configuration
- [ ] Certificate pinning (optional, mobile)

### 3.2 At Rest

| Data | Encryption |
|------|------------|
| Database | Supabase managed (AES-256) |
| File storage | Supabase Storage (AES-256) |
| Local cache | Device encryption |
| Secure storage | Expo SecureStore (Keychain/Keystore) |

#### Implementation
- [ ] Verify Supabase encryption settings
- [ ] Use SecureStore for sensitive local data
- [ ] No sensitive data in AsyncStorage

---

## 4. API Security

### 4.1 Authentication

- [ ] All endpoints require valid JWT
- [ ] Token validation on every request
- [ ] Proper 401/403 error responses

### 4.2 Authorization

- [ ] RLS policies enforced
- [ ] Endpoint-level role checks
- [ ] Resource ownership verification

### 4.3 Input Validation

- [ ] Pydantic models for request validation
- [ ] SQL injection prevention (parameterized queries)
- [ ] File type validation for uploads
- [ ] Size limits on uploads

### 4.4 Rate Limiting

| Endpoint Category | Limit |
|-------------------|-------|
| Authentication | 10/minute |
| Read operations | 100/minute |
| Write operations | 30/minute |
| File uploads | 10/minute |
| Audio processing | 5/minute |

#### Implementation
- [ ] Rate limiting middleware
- [ ] Per-user tracking
- [ ] 429 response with retry-after header

### 4.5 CORS

- [ ] Whitelist allowed origins
- [ ] Credentials handling
- [ ] Preflight caching

---

## 5. Mobile Security

### 5.1 Secure Storage

| Data | Storage Method |
|------|----------------|
| Auth tokens | Expo SecureStore |
| User preferences | AsyncStorage (non-sensitive) |
| Cached lessons | SQLite/AsyncStorage |
| Downloaded audio | File system (encrypted device) |

### 5.2 App Security

- [ ] No sensitive data in logs
- [ ] Certificate pinning (production)
- [ ] Root/jailbreak detection (optional)
- [ ] App Transport Security (iOS)

### 5.3 Recording Security

- [ ] Clear recording indicator (red dot)
- [ ] Audio saved locally first
- [ ] User controls upload decision
- [ ] No background recording

---

## 6. Content Safety

### 6.1 User-Generated Content

| Content Type | Moderation |
|--------------|------------|
| Chat messages | Report button, instructor review |
| Audio submissions | Instructor review |
| Video submissions | Instructor review |
| Text submissions | Instructor review |

#### Implementation
- [ ] Report functionality
- [ ] Content flagging system
- [ ] Instructor moderation queue
- [ ] Block/mute capabilities

### 6.2 Abuse Prevention

- [ ] Spam detection (repeated messages)
- [ ] Rate limiting on submissions
- [ ] Block user capability
- [ ] Report to admin escalation

### 6.3 AI Safety

When using AI features:
- [ ] Warning about not sharing sensitive info
- [ ] No PII in AI prompts
- [ ] Prompt templates for safe usage
- [ ] Output filtering

---

## 7. OWASP Mobile Top 10 Checklist

### M1: Improper Platform Usage
- [ ] Follow iOS/Android security guidelines
- [ ] Proper permission requests
- [ ] No sensitive data in backups

### M2: Insecure Data Storage
- [ ] Encrypt sensitive local data
- [ ] Use secure storage APIs
- [ ] Clear data on logout

### M3: Insecure Communication
- [ ] TLS for all network calls
- [ ] Certificate validation
- [ ] No sensitive data in URLs

### M4: Insecure Authentication
- [ ] Strong auth mechanism (OTP)
- [ ] Session management
- [ ] Secure token storage

### M5: Insufficient Cryptography
- [ ] Use platform crypto APIs
- [ ] No custom crypto implementations
- [ ] Strong algorithms (AES-256)

### M6: Insecure Authorization
- [ ] Server-side authorization
- [ ] Role verification
- [ ] Resource access control

### M7: Client Code Quality
- [ ] Input validation
- [ ] Error handling
- [ ] No hardcoded secrets

### M8: Code Tampering
- [ ] Code signing
- [ ] Integrity checks (optional)
- [ ] Obfuscation (production)

### M9: Reverse Engineering
- [ ] No secrets in client code
- [ ] Server-side validation
- [ ] API key protection

### M10: Extraneous Functionality
- [ ] Remove debug code
- [ ] No test accounts in production
- [ ] Disable dev tools in production

---

## 8. Incident Response

### 8.1 Security Incident Types

1. Data breach
2. Unauthorized access
3. Service disruption
4. Malicious content

### 8.2 Response Procedures

1. **Identify**: Detect and confirm incident
2. **Contain**: Limit damage
3. **Eradicate**: Remove threat
4. **Recover**: Restore services
5. **Learn**: Post-mortem and improvements

### 8.3 Communication

- Notify affected users within 72 hours
- Clear communication about impact
- Steps users should take
- Follow-up when resolved

---

## 9. Compliance Considerations

### 9.1 GDPR Principles (Applied Globally)

- [ ] Lawful basis for processing
- [ ] Purpose limitation
- [ ] Data minimization
- [ ] Accuracy
- [ ] Storage limitation
- [ ] Security
- [ ] Accountability

### 9.2 Saudi Data Regulations

- [ ] Data localization awareness
- [ ] Cultural appropriateness
- [ ] Local compliance review

### 9.3 Accessibility

- [ ] WCAG 2.1 AA compliance target
- [ ] Screen reader support
- [ ] Color contrast
- [ ] Text sizing

---

## 10. Security Review Schedule

| Activity | Frequency |
|----------|-----------|
| Dependency updates | Weekly |
| Security patch review | Weekly |
| Access audit | Monthly |
| Penetration testing | Annually |
| Privacy policy review | Annually |
| Incident response drill | Annually |

---

## 11. Pre-Launch Checklist

### Environment Configuration
- [ ] Production environment variables set
- [ ] Debug mode disabled
- [ ] Proper logging levels
- [ ] Error reporting configured

### Authentication
- [ ] OTP working with real emails
- [ ] Rate limiting active
- [ ] Session timeout configured

### Data Protection
- [ ] Encryption verified
- [ ] Backup procedures tested
- [ ] Data export working
- [ ] Deletion cascade working

### API Security
- [ ] All endpoints authenticated
- [ ] Rate limiting active
- [ ] Input validation complete
- [ ] CORS properly configured

### Mobile Security
- [ ] SecureStore working
- [ ] No sensitive logs
- [ ] App permissions justified
- [ ] Privacy policy linked

### Content Safety
- [ ] Report button working
- [ ] Moderation queue accessible
- [ ] Block functionality working

### Monitoring
- [ ] Error tracking active
- [ ] Performance monitoring
- [ ] Security alerting
- [ ] Audit logging
