# Design Notes

## Visual Philosophy

The design follows a **"literary digital space"** aesthetic — minimal, typographically rich, and content-focused. Every element serves the reading experience. The two themes represent two moods of reading:

- **Midnight Library** (dark): Deep navy-blacks with warm gold accents. Evokes late-night reading by lamplight.
- **Ivory Paper** (light): Warm off-whites with the same gold accent. Evokes a quality printed page.

## Typography Choices

### Fonts
- **Inter** (Latin): A humanist sans-serif designed specifically for screen readability. Variable weight support allows precise typographic hierarchy. Used for all English UI text and English body content.
- **Noto Naskh Arabic** (Arabic): A Naskh-style Arabic font from the Noto family. Naskh is the most readable Arabic script style for body text. Complete Unicode coverage ensures no broken glyphs.

### Type Scale
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 (page titles) | 36–44px | 700 (bold) | 1.2 |
| H2 (section headings) | 28–32px | 600 (semibold) | 1.3 |
| Body (UI text) | 16px | 400 (regular) | 1.5 |
| Reader body (S) | 16px | 400 | 1.75 (EN) / 1.85 (AR) |
| Reader body (M) | 19px | 400 | 1.85 (EN) / 1.95 (AR) |
| Reader body (L) | 22px | 400 | 1.95 (EN) / 2.05 (AR) |
| Small text / meta | 12–14px | 400–500 | 1.4 |

### Arabic Typography Adjustments
- Line height increased by +0.1 across all reader font sizes (Arabic characters have more vertical complexity)
- `font-family: "Noto Naskh Arabic", serif` applied when `dir="rtl"` is active
- No word-spacing adjustments needed — Noto Naskh Arabic handles this internally

## Spacing System

Based on Tailwind's default 4px grid:
- **Page padding**: 16px (mobile) / 24px (desktop)
- **Card padding**: 24px
- **Section gaps**: 24–32px
- **Reader column max-width**: 720px (optimal reading line length ~65–75 characters)
- **Component gaps**: 4–8px (tight), 12–16px (comfortable), 24–32px (spacious)

## Color System

### Midnight Library (Dark)
| Token | Value | Usage |
|-------|-------|-------|
| bg-primary | #10121F | Page background |
| bg-secondary | #191B2A | Card backgrounds, inputs |
| bg-tertiary | #1E2030 | Hover states, badges |
| text-primary | #E8E0D0 | Headings, important text |
| text-secondary | #B8A98E | Body text, descriptions |
| text-tertiary | #8A7E6A | Meta text, timestamps |
| accent | #C9A96E | Links, buttons, highlights |
| border | #2A2D3A | Borders, dividers |

### Ivory Paper (Light)
| Token | Value | Usage |
|-------|-------|-------|
| bg-primary | #FFFDF7 | Page background |
| bg-secondary | #FFF9E8 | Card backgrounds, inputs |
| bg-tertiary | #FFF3D1 | Hover states, badges |
| text-primary | #1a1a2e | Headings, important text |
| text-secondary | #4a4a5e | Body text, descriptions |
| text-tertiary | #7a7a8e | Meta text, timestamps |
| accent | #C9A96E | Links, buttons, highlights (same in both themes) |
| border | #e8e0d0 | Borders, dividers |

The gold accent (#C9A96E) is intentionally the same in both themes — it acts as the brand color and creates visual continuity when switching.

## RTL Handling

### Layout Mirroring
- `dir="rtl"` is set on `<html>` when Arabic locale is active
- Tailwind's logical properties are preferred where possible
- Manual mirroring applied to:
  - Navigation arrow icons (rotated 180°)
  - Chapter prev/next buttons
  - Blockquote border (left → right)
  - List padding (left → right)
  - Back navigation arrows

### Content Direction
- Each Work has a `language` field (`en` | `ar`)
- The reader page sets `dir` based on the **work's language**, not the UI locale
- This means: Arabic UI + English content → UI is RTL but reading column is LTR
- This is correct behavior — the content direction should match the content language

### Spacing in RTL
- CSS custom properties ensure consistent spacing regardless of direction
- No `margin-left` / `margin-right` — using logical properties or symmetric spacing
- Card layouts use `gap` instead of directional margins

## Reader Page Design

The reader page is the most important view. Design goals:
1. **Distraction-free**: Minimal chrome. Controls fade into a subtle top bar.
2. **Comfortable**: Max-width 720px column (optimal for reading), generous padding.
3. **Flexible**: Three font sizes (S/M/L) to accommodate different preferences.
4. **Premium feel**: Smooth transitions, quality typography, breathing room.

### For Poems
- Markdown line breaks are preserved perfectly
- Extra vertical spacing between stanzas (via paragraph margins)
- Centered reading column gives verses room to breathe

### For Novels
- Chapter navigation (prev/next) at bottom of each section
- Progress indicator showing "Chapter X/Y" at the top
- Table of contents accessible from the work page

## Component Design Patterns

### Cards
- Consistent 24px padding
- Subtle border (1px, theme-aware)
- Two shadow levels: resting and hover
- Rounded corners (12px / `rounded-xl`)
- Smooth hover elevation transition

### Buttons
- Three variants: primary (gold), secondary (outline), ghost (transparent)
- All include hover state with subtle lift (`translateY(-1px)`)
- Focus states with visible ring for keyboard navigation
- Disabled state: reduced opacity

### Inputs
- Clean border with theme-aware color
- Focus state: accent color ring
- Consistent height and padding across all input types

## Accessibility

- **Contrast**: All text-on-background combinations meet WCAG AA (4.5:1 for body text, 3:1 for large text)
- **Focus states**: Visible focus rings on all interactive elements
- **Keyboard navigation**: Tab order follows visual layout; all actions accessible via keyboard
- **Screen readers**: Semantic HTML (nav, main, article, section, header, footer)
- **Language attributes**: `lang` attribute set on `<html>` and content sections
- **Direction**: `dir` attribute properly set for RTL/LTR switching

## Performance Considerations

- Google Fonts loaded with `display=swap` to prevent FOIT (Flash of Invisible Text)
- Theme stored in localStorage to prevent flash of wrong theme
- Server components for data fetching — minimal client-side JavaScript on page load
- Images use Next.js `<Image>` with optimization and lazy loading
