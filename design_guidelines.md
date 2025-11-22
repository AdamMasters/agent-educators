# Agent Educators Platform - Design Guidelines

## Design Approach
**Hybrid Reference Strategy**: Drawing inspiration from Coursera/Udemy (course sections), ProductHunt (agent gallery cards), and Notion (clean professional aesthetic) to create a trustworthy, modern educational platform that balances credibility with approachability.

## Core Design Principles
1. **Credibility First**: Professional aesthetic that builds trust with educators
2. **Clarity Over Complexity**: Information hierarchy that guides users naturally
3. **Community-Driven**: Design that encourages sharing and collaboration
4. **Accessible Learning**: Inclusive design for all educator skill levels

## Typography System

**Font Stack**: Inter (primary), system-ui fallback
- **H1 Hero**: 3.5rem (56px), font-weight 800, tracking-tight, max-w-4xl
- **H2 Section**: 2.5rem (40px), font-weight 700, tracking-tight
- **H3 Card Title**: 1.5rem (24px), font-weight 600
- **H4 Subsection**: 1.25rem (20px), font-weight 600
- **Body Large**: 1.125rem (18px), font-weight 400, leading-relaxed
- **Body**: 1rem (16px), font-weight 400, leading-relaxed
- **Small/Meta**: 0.875rem (14px), font-weight 500, text-gray-600

## Layout System

**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 (consistent rhythm)
- Section padding: py-20 (desktop), py-12 (mobile)
- Card padding: p-6
- Component gaps: gap-6 to gap-8
- Container max-width: max-w-7xl with px-6

**Grid Systems**:
- Course/Tool cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Agent gallery: grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8
- Feature sections: Two-column splits (grid-cols-1 lg:grid-cols-2)

## Component Library

### Navigation
- Sticky header with blur backdrop (backdrop-blur-sm bg-white/90)
- Logo left, main nav center, CTA buttons right
- Mobile: Hamburger menu with slide-in drawer
- Height: h-16, subtle bottom border

### Hero Section (Homepage)
- Height: min-h-[600px], not full viewport
- Two-column layout: 60% content (left), 40% visual (right)
- Headline + subheading + dual CTA buttons
- Background: Subtle gradient overlay on abstract education imagery
- CTA buttons: Primary (solid blue) + Secondary (outline)

### Card Components

**Course Cards**:
- Thumbnail image top (aspect-ratio-16/9)
- Badge overlay (Free/Premium, top-right)
- Title (H3), duration + difficulty row, description (2 lines), enroll button
- Hover: Subtle lift (translate-y-1) + shadow increase

**Agent Cards**:
- Compact header with avatar/icon
- Subject + exam board tags (small badges)
- Title, description (3 lines max), creator info
- Star rating + "View Details" button
- Border + subtle shadow, rounded-xl

**Tool Cards**:
- Logo/icon circle (64px) top-left
- Category badges, tool name (H4), description (2-3 lines)
- Pricing badge (bottom-left), "Visit Tool" link (bottom-right)
- Light background with border

### Forms
- Input fields: h-12, rounded-lg, border-gray-300, focus ring (blue)
- Labels: font-medium, mb-2
- Submit buttons: w-full on mobile, w-auto on desktop
- Error states: red border + message below field

### Badges & Tags
- Small rounded-full or rounded-md pills
- Heights: h-6 to h-8
- Color-coded by type (blue for subjects, orange for difficulty, green for free)

### Progress Indicators
- Linear progress bars: h-2, rounded-full, blue fill
- Percentage display adjacent
- Module checkmarks for completion

## Page-Specific Layouts

### Homepage Structure
1. Hero section with dual CTA (min-h-[600px])
2. Three value props in card grid (3 columns desktop, 1 mobile)
3. Featured agents showcase (4-6 cards in grid)
4. Stats banner (single row, 3-4 metrics)
5. CTA section with newsletter signup
6. Footer with links + social

### Course Catalog Page
- Filter sidebar (left, 1/4 width desktop, collapsible mobile)
- Course grid (right, 3/4 width, 3 columns)
- Search bar top-right
- Sort dropdown

### Course Detail Page
- Breadcrumb navigation
- Course header: title, instructor, rating, enroll CTA
- Sticky sidebar (right): Course info card with enroll button, progress
- Main content: Accordion-style modules, expandable lessons
- Each module: Number, title, duration, completion status

### Agent Gallery
- Hero banner with search + filter chips
- Filter panel (collapsible sidebar or top bar)
- Gallery grid (3 columns desktop)
- "Submit Agent" floating action button (bottom-right, sticky)

### Dashboard
- Top stats cards (4 across: enrolled courses, completed, saved agents, submissions)
- Two-column layout: Recent activity (left 2/3), Quick actions (right 1/3)
- Course progress cards with continue buttons

## Images

**Hero Image**: Abstract illustration showing educators + AI collaboration (geometric shapes, floating screens, knowledge symbols) - positioned right side of hero, 40% width, semi-transparent overlay

**Feature Visuals**: Icons/illustrations for each value prop (Learn, Build, Share) - custom educational iconography

**Course Thumbnails**: Placeholder graphics with subject matter theming (science beakers, math equations, language books) - colorful, modern

**Agent Cards**: Avatar-style icons representing AI agents - geometric/minimal style

**Tool Logos**: Actual logos for real tools, placeholder geometric shapes for examples

**Background Patterns**: Subtle dot grids or wave patterns on alternating sections for depth

## Accessibility
- Minimum touch target: 44x44px for all interactive elements
- Color contrast: WCAG AA (4.5:1 for body text, 3:1 for large)
- Focus indicators: 2px blue outline on all interactive elements
- Skip navigation link
- Semantic HTML with proper heading hierarchy
- Form labels always visible (no placeholder-only inputs)

## Animations
Use sparingly, only for:
- Card hover lifts (transform translateY -4px, 200ms ease)
- Button state transitions (150ms)
- Page transitions: Fade in content (300ms)
- Loading spinners
NO scroll-triggered animations or complex parallax