# TaskFlow Pro — Complete Website Developer & Designer Prompt

**Version:** 1.0
**Project:** TaskFlow Pro Marketing & Product Website
**Based on:** Digital Marketing Coursework Report (March 2026)
**Target Audience:** University students (18–24) and young professionals (25–35) in the UK

---

## 1. PROJECT OVERVIEW

Build a complete **5-page marketing and product microsite** for **TaskFlow Pro** — a student-focused task management and project collaboration SaaS app. The site must function as a **digital marketing funnel**, guiding visitors from awareness through to free trial conversion. It is optimised for **SEO**, integrated with **Google Forms** for email capture, and designed to reflect a modern, trustworthy, productivity-focused SaaS brand.

The site must be:
- Fully responsive (mobile-first)
- SEO-optimised with semantic HTML, proper heading hierarchy, meta tags, and alt text
- Accessible (WCAG 2.1 AA compliant)
- Fast-loading (Core Web Vitals: LCP < 2.5s, CLS < 0.1)
- Deployable as a static site on GitHub Pages / Netlify / Google Sites

---

## 2. BRAND IDENTITY

### 2.1 Brand Personality
TaskFlow Pro is **smart, clean, empowering, and student-friendly**. The brand sits at the intersection of **productivity software** and **student culture** — it should feel like Notion met Linear, designed for someone who cares about getting things done but also has taste. Approachable but not childish, professional but not corporate.

### 2.2 Brand Voice
- Clear, direct, and confident
- Uses second-person ("you", "your") to feel personal
- Avoids jargon; speaks like a smart friend, not a sales brochure
- Action-oriented CTAs: "Start free", "See how it works", "Try TaskFlow Pro"

### 2.3 Logo Treatment
- **Wordmark:** "TaskFlow Pro" in the primary heading font
- **Icon:** A stylised checkmark or flowing arrow inside a rounded square (SVG)
- **Tagline:** *"Get everything done. Miss nothing."*

---

## 3. DESIGN SYSTEM

### 3.1 Colour Palette

```
Primary Blue (Brand):     #1A6BFF   -> buttons, links, highlights
Dark Navy (Headers/Text): #0D1B3E   -> headings, navbar background
Soft White (Background):  #F8FAFF   -> page background
Pure White (Cards):       #FFFFFF   -> card surfaces
Accent Teal:              #00C9A7   -> success states, badges, highlights
Warm Amber (CTA Accent):  #FF8C42   -> secondary CTAs, urgency banners
Muted Grey (Body Text):   #4A5568   -> body copy, secondary text
Light Grey (Borders):     #E2E8F0   -> dividers, card borders
Error Red:                #E53E3E   -> form errors
```

### 3.2 Typography

```
Display Font:   'Sora' (Google Fonts) — headings, hero titles
Body Font:      'DM Sans' (Google Fonts) — body copy, UI labels
Mono Font:      'JetBrains Mono' (Google Fonts) — code snippets, feature tags
```

**Scale:**
```
H1:   3.5rem / 700 weight / line-height 1.15
H2:   2.25rem / 700 weight / line-height 1.2
H3:   1.5rem / 600 weight / line-height 1.3
H4:   1.125rem / 600 weight
Body: 1rem / 400 weight / line-height 1.7
Small: 0.875rem / 400 weight
```

### 3.3 Spacing System (8pt grid)
```
4px / 8px / 12px / 16px / 24px / 32px / 48px / 64px / 96px / 128px
```

### 3.4 Border Radius
```
Small (buttons, inputs): 8px
Medium (cards):          16px
Large (modals, hero):    24px
Pill (badges, tags):     999px
```

### 3.5 Shadows
```
Card:    0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.06)
Elevated: 0 8px 32px rgba(26,107,255,0.12)
Hover:   0 16px 48px rgba(26,107,255,0.18)
```

### 3.6 Motion & Animation
```
Default transition:  all 0.2s ease
Hover lift:          transform translateY(-3px) + shadow increase
Fade in on scroll:   opacity 0->1 + translateY(20px->0), 0.5s ease
Stagger delay:       100ms per item in lists/grids
CTA pulse:           subtle box-shadow pulse on primary button (2s loop)
```

---

## 4. COMPONENT LIBRARY

### 4.1 Navigation Bar (Sticky)
```
Layout:     Logo (left) | Nav links (centre) | CTA button (right)
Height:     72px
Background: #0D1B3E with backdrop-filter blur on scroll
Logo:       SVG icon + "TaskFlow Pro" wordmark in white
Nav links:  Home | Features | Pricing | Blog | About
CTA button: "Start Free Trial" -> #1A6BFF, rounded-full, white text
Mobile:     Hamburger menu -> full-screen overlay with slide-in nav links
Behaviour:  Transparent on hero section, solid dark navy on scroll (0.3s transition)
Active:     Underline accent in #00C9A7
```

### 4.2 Hero Section
```
Layout:     60/40 split — text left, product mockup right
Background: Dark navy gradient (#0D1B3E -> #1a2f6e) with subtle dot-grid pattern
Height:     100vh desktop, auto mobile

Content:
  - Pre-headline badge: "Graduated Built for students. Free to start." (pill badge, teal)
  - H1: "The Task Management App Built for How Students Actually Work"
  - Subtext: "Manage deadlines, collaborate on group projects, and never miss a submission again."
  - Primary CTA: "Start Free — No Card Needed" (solid blue, 56px height)
  - Secondary CTA: "Watch Demo ->" (ghost button, white border)
  - Social proof: "***** Trusted by 2,400+ students across UK universities"
  - Right side: Browser-frame mockup of dashboard, floating with drop shadow

Animations:
  - Text stagger fade-in on load (100ms delay between lines)
  - Mockup slides in from right (0.6s ease)
  - Floating animation on mockup (subtle CSS keyframe, slow loop)
```

### 4.3 Primary Button
```
Default: bg #1A6BFF, white text, px-8 py-3.5, rounded-lg, font-semibold
Hover:   bg #1557e0, translateY(-2px), elevated shadow
Active:  bg #1245c4, translateY(0)
Loading: spinner icon replaces text
Pulse:   glowing blue box-shadow animation for hero CTA (2s infinite)
```

### 4.4 Feature Card
```
Container:  white bg, 16px radius, card shadow, 32px padding
Icon:       48px rounded-lg, teal bg (15% opacity), teal icon
Title:      H3, dark navy
Body:       1rem body text, muted grey
Hover:      lift effect + elevated shadow
```

### 4.5 Pricing Card
```
Layout:     3 cards side-by-side (Free / Pro / Team)
Pro card:   highlighted with blue border, "Most Popular" badge, scale(1.04)
Contents:   plan name, price, billing period, feature list, CTA button
Features:   checkmark in teal for included, grey dash for excluded
```

### 4.6 Testimonial Card
```
Contents:   5-star rating (amber), quote text, avatar circle, name, university/role
Layout:     Carousel on mobile, 3-column grid on desktop
Style:      White background with 4px solid #1A6BFF left border
```

### 4.7 FAQ Accordion
```
Trigger:    Full-width row with question + chevron icon (right)
Open:       Chevron rotates 180deg, answer slides down (max-height transition)
Borders:    Subtle bottom border between items
```

### 4.8 Form Input
```
Height:      48px
Border:      1.5px solid #E2E8F0
Focus:       1.5px solid #1A6BFF + light blue shadow ring
Label:       Above input, DM Sans 14px semibold
Error:       Red border + error message below in red
Placeholder: 60% opacity
```

### 4.9 Badge / Tag
```
Shape:    Pill (border-radius 999px)
Variants: teal (success), blue (info), amber (warning), grey (neutral)
Size:     12px font, px-3 py-1
```

### 4.10 Footer
```
Layout:     4-column grid (logo+tagline | Product | Company | Connect)
Background: #0D1B3E
Text:       #94A3B8 (muted)
Links:      White on hover
Bottom bar: Copyright + GDPR notice + "Made with for students"
Social:     GitHub, LinkedIn, Twitter/X (SVG icons, hover teal)
```

---

## 5. PAGE SPECIFICATIONS

---

### PAGE 1: HOME (index.html)

**SEO Title:** TaskFlow Pro - The #1 Task Management App for Students
**Meta Description:** TaskFlow Pro is the free task management app for students. Manage deadlines, track assignments, and collaborate with classmates - all in one place. Start free today.
**Primary Keyword:** task management app for students

#### Sections (top to bottom):

**1.1 Navigation Bar** — see component 4.1

**1.2 Hero Section** — see component 4.2
- Animated gradient with floating geometric shapes (low opacity blue circles)
- Dashboard Kanban mockup image on the right side

**1.3 Social Proof Bar**
```
Background: #F0F4FF strip immediately below hero
Content:    "Trusted by students at:" + 5-6 university name text logos
Animation:  Scrolling marquee on mobile
```

**1.4 Problem / Solution Block**
```
Layout:     2-column alternating on scroll
Left (dark): "Sound familiar?" — 3 pain-point cards with emoji icons
  - "Missing deadlines because your notes are everywhere"
  - "Group project chaos with no clear task ownership"
  - "Using 5 different apps just to stay organised"
Right (light): "TaskFlow Pro fixes this." — 3 solution cards in teal/blue
```

**1.5 Key Features Teaser (3 Cards)**
```
Heading: "Everything you need. Nothing you don't."
Cards:   Task Board | Deadline Reminders | Team Collaboration
Each:    Icon + title + 1-line description + "Learn more ->" link to features.html
Layout:  3-column grid (desktop), 1-column (mobile)
```

**1.6 How It Works (3 Steps)**
```
Heading:    "Up and running in 3 minutes"
Visual:     Numbered circles (1, 2, 3) connected by dashed line
Step 1:     "Create your workspace" — Sign up free, no card needed
Step 2:     "Add your tasks & deadlines" — Import or add manually
Step 3:     "Invite your team" — Share with classmates
Background: Light blue tint (#F0F6FF)
```

**1.7 Email Capture (Google Form)**
```
Background: Dark navy (#0D1B3E)
Heading (white): "Get productivity tips + early access to new features"
Subtext (muted): "Join 2,400+ students already using TaskFlow Pro"
Embed Google Form:
  URL: https://docs.google.com/forms/d/e/1FAIpQLSe-GscswDB6LJbkzSgwwD5fRBSFTzXS_laY7xLi7t6uW3ypUg/viewform?embedded=true
  iframe width 100%, height 520px
  OR replicate as custom styled HTML form matching brand
Submit CTA: "Join the Community ->" in amber (#FF8C42)
GDPR note:  "We respect your privacy. Unsubscribe anytime."
```

**1.8 Testimonials**
```
Heading:  "What students are saying"
3 cards using component 4.6:
  - "TaskFlow Pro completely changed how I manage my dissertation." — Amara K., UCL
  - "Our group project went from chaotic to super organised in one day." — James T., Manchester
  - "The deadline reminder feature saved me more than once this semester!" — Sofia R., Edinburgh
```

**1.9 Final CTA Banner**
```
Background: Blue gradient
Heading:    "Ready to take control of your workload?"
CTA:        "Start Free Trial — No Card Needed"
Subtext:    "Takes 2 minutes. Cancel anytime."
```

**1.10 Footer** — see component 4.10

---

### PAGE 2: FEATURES (features.html)

**SEO Title:** TaskFlow Pro Features - Free Project Management Software for University Students
**Meta Description:** Discover TaskFlow Pro's powerful features: task boards, deadline trackers, team collaboration tools, and more. Free project management software built for UK university students.
**Primary Keyword:** free project management software for university students

#### Sections:

**2.1 Page Hero (Compact, ~400px)**
```
H1:         "TaskFlow Pro Features - Free Project Management Software for University Students"
Subtext:    "Built for the way students actually work — not corporate project managers."
CTA:        "Start Free ->"
Background: Dark navy gradient
```

**2.2 Feature Grid Overview**
```
8-icon overview grid:
Task Boards | Deadlines | Team Chat | File Attachments | Calendar Sync | Progress Tracking | Mobile App | Integrations
Layout:    4x2 grid (desktop), 2x4 (mobile)
Style:     Icon + label only (no descriptions — links to detail sections)
Background: #F8FAFF
```

**2.3 Feature Deep Dives (Alternating Layout — 6 features)**
```
Each block: product mockup screenshot (placeholder) + H2 + description + bullet list + CTA link
Alternates: mockup-left/text-right, then text-left/mockup-right

Feature 1: "Smart Task Boards"
  Mockup:   Kanban board view
  Desc:     Organise tasks visually with drag-and-drop boards. Create custom columns to match your workflow.
  Bullets:  Drag-and-drop tasks | Priority labels | Due date indicators | Assignee avatars

Feature 2: "Never Miss a Deadline"
  Mockup:   Calendar/deadline view
  Desc:     Smart reminders before every deadline. Sync with your timetable and never submit late again.
  Bullets:  Email & push reminders | Countdown timers | Recurring deadlines | Calendar export (iCal)

Feature 3: "Built for Group Projects"
  Mockup:   Team collaboration view
  Desc:     Invite classmates, assign tasks, and track who's doing what in one shared workspace.
  Bullets:  Real-time updates | Task assignments | Comment threads | Progress visibility

Feature 4: "Deadline Tracker for University Students"
  Mockup:   Module deadline list
  Desc:     Track all assignment deadlines across every module in one clean dashboard.
  Bullets:  Module tagging | Completion status | Priority scoring | Export to PDF

Feature 5: "Progress Analytics"
  Mockup:   Progress charts
  Desc:     See weekly performance with visual completion charts and productivity scores.
  Bullets:  Weekly completion rate | Upcoming workload forecast | Personal productivity score

Feature 6: "Works Everywhere"
  Mockup:   Multi-device (desktop, tablet, mobile)
  Desc:     Access from any device — everything syncs automatically in real time.
  Bullets:  Mobile-responsive | PWA installable | Offline mode | Cross-device sync
```

**2.4 Comparison Table**
```
Heading:  "How TaskFlow Pro compares"
Rows:     Price | Student-focused | Deadline reminders | Team collaboration | Mobile app | Free tier | UK support
Columns:  TaskFlow Pro (highlighted) | Trello | Notion | Asana
```

**2.5 Integrations Strip**
```
Heading:  "Plays well with your existing tools"
Logos:    Google Calendar | Google Drive | Outlook | Slack | Zoom | Blackboard (LMS)
Style:    Greyscale default, colour on hover
```

**2.6 CTA Banner** — same as Home section 1.9

---

### PAGE 3: PRICING (pricing.html)

**SEO Title:** TaskFlow Pro Pricing - Free Task Management App for Students
**Meta Description:** Start free with TaskFlow Pro. Compare Free, Pro, and Team plans. No credit card required. The best free task management app for students in the UK.
**Primary Keyword:** free task management app

**3.1 Page Hero**
```
H1:     "Simple Pricing. Powerful Features."
Subtext: "Start free. Upgrade when you're ready. Cancel anytime."
Toggle: Monthly / Annual billing (Annual shows "Save 40%" badge)
```

**3.2 Pricing Cards (3 Cards)**
```
FREE (0/month):
  Badge: "Perfect to start"
  Features: 3 projects | 10 tasks/project | 1 team member | Basic reminders | Mobile access
  Missing: Analytics | Integrations | Priority support
  CTA: "Get Started Free" (solid blue)

PRO (4.99/month or 2.99/month annual):
  Badge: "Most Popular" (highlighted card, blue border, scale 1.04)
  Features: Unlimited projects | Unlimited tasks | 5 team members | Advanced reminders | Calendar sync | Analytics | File attachments
  CTA: "Start 14-Day Free Trial" (solid blue with pulse animation)

TEAM (9.99/month per team or 6.99/month annual):
  Badge: "For study groups"
  Features: Everything in Pro | Unlimited members | Team analytics | Priority support | Custom branding | Onboarding
  CTA: "Contact Us" (ghost button)
```

**3.3 Student Discount Banner**
```
Background: Teal gradient (#00C9A7 to #1A6BFF)
Heading:    "Are you a student? Get Pro free for 6 months."
Body:       "Verify your student email and get 6 months of TaskFlow Pro at no cost."
CTA:        "Claim Student Discount ->"
```

**3.4 FAQ Accordion (8 questions)**
```
Q1: Is the free plan really free forever?
Q2: Do I need a credit card to start?
Q3: How does the student discount work?
Q4: Can I upgrade or downgrade my plan?
Q5: What happens to my data if I cancel?
Q6: Is there a team plan for study groups?
Q7: Do you offer university/institution licences?
Q8: How secure is my data?
```

**3.5 Trust Signals Row**
```
4 icons with text (inline, centred):
SSL Encrypted | GDPR Compliant | No Hidden Fees | UK-Based Support
```

---

### PAGE 4: ABOUT (about.html)

**SEO Title:** About TaskFlow Pro - Student Task Management Built in the UK
**Meta Description:** TaskFlow Pro was built by students, for students. Learn about our mission to make university life more manageable with free, smart task management software.
**Primary Keyword:** student productivity software UK

**4.1 Page Hero**
```
H1:      "Built by Students. For Students."
Subtext: "We got tired of missing deadlines and chaotic group projects. So we built the tool we wished existed."
Background: Warm gradient (navy to blue)
```

**4.2 Mission Statement**
```
Large pull-quote: "Our mission is to help every student stay on top of their work — without spending hours managing it."
3 key stats grid:
  2,400+ students | 3 UK universities | 94% would recommend
```

**4.3 Team Cards (3-4 cards)**
```
Each: Circular avatar (initials fallback), Name, Role, 1-line bio
Roles: Lead Developer | UI/UX Designer | Marketing Lead | Product Manager
```

**4.4 Story Timeline (Vertical)**
```
Sept 2025: "Had the idea during a chaotic group project"
Oct 2025:  "Built the first prototype in 3 weeks"
Nov 2025:  "Launched beta to 50 students at our university"
Jan 2026:  "Reached 500 users"
Mar 2026:  "Officially launched TaskFlow Pro"
```

**4.5 Values Grid (4 cards)**
```
Student-First | Keep it Simple | Privacy Matters | Always Improving
```

**4.6 Contact Section (2-column)**
```
Left: Email, Location (UK), Response time (24hrs weekdays)
Right: Contact form (Name, Email, Message textarea, Send button)
```

---

### PAGE 5: BLOG (blog.html)

**SEO Title:** TaskFlow Pro Blog - Productivity Tips for Students
**Meta Description:** Read expert productivity tips, study strategies, and task management guides written for UK university students. Study smarter with TaskFlow Pro.
**Primary Keyword:** productivity tips for students UK

**5.1 Page Hero**
```
H1:      "Productivity Tips & Resources for Students"
Subtext: "Guides, strategies, and insights to help you study smarter, not harder."
Search:  Search bar with JS filter ("Search articles...")
```

**5.2 Featured Article (Full-width card)**
```
Article: "The Complete Guide to Managing University Deadlines in 2026"
Includes: Featured image placeholder, category badge, H2, excerpt, read time, author, date
CTA: "Read Article ->"
```

**5.3 Category Filter Bar**
```
Pill buttons: All | Productivity | Study Tips | Tools | Collaboration | Career
Active: Filled blue pill; Inactive: Outlined grey pill
JS: Filter articles on click with fade transition
```

**5.4 Article Grid (3-column, 6 articles)**
```
Each card: Category badge | H3 title | 2-line excerpt | Read time | Author avatar | Date | "Read more ->"

1. "Top 5 Productivity Tips Every University Student Needs" — Productivity
2. "How to Manage Group Projects Without the Drama" — Collaboration
3. "Deadline Tracker vs To-Do List: Which is Right for You?" — Tools
4. "The Pomodoro Technique: Does it Actually Work for Students?" — Study Tips
5. "Free Project Management Software for University Students: Compared" — Tools
6. "How to Organise Your Dissertation with a Task Management App" — Study Tips
```

**5.5 Newsletter CTA (compact Google Form embed)**
```
Compact version of Home 1.7 form section
Same Google Form URL embedded
Heading: "Get weekly productivity tips in your inbox"
```

---

## 6. SEO REQUIREMENTS

### 6.1 Per-Page Meta Tags (every page must include)
```html
<title>[Page Title]</title>
<meta name="description" content="[Description]">
<meta name="keywords" content="[keywords]">
<link rel="canonical" href="[URL]">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="/assets/og-image.png">
<meta property="og:url" content="...">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="...">
<meta name="twitter:description" content="...">
```

### 6.2 Structured Data (JSON-LD)
```json
Home page:
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "TaskFlow Pro",
  "applicationCategory": "ProductivityApplication",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "GBP" },
  "operatingSystem": "Web"
}

Blog: Article schema
Pricing: Product + Offer schema
About: Organization schema
```

### 6.3 Keyword Targets Per Page
```
Home:     "task management app for students", "free task management app UK"
Features: "free project management software for university students", "deadline tracker"
Pricing:  "free task management app", "student project management software"
About:    "student productivity software UK"
Blog:     "productivity tips for students UK", "how to manage university deadlines"
```

### 6.4 Internal Linking Map
```
Home -> Features:  "See all features" anchor
Home -> Pricing:   "View our free plan" anchor
Home -> Sign-up:   "Start your free trial today"
Features -> Pricing: "Compare our plans"
Features -> Blog:  "Read our productivity blog"
Pricing -> Features: "Learn more about features"
Blog posts -> Home: "Try TaskFlow Pro free"
Blog posts -> Features: "See how TaskFlow tracks deadlines"
About -> Features: "Explore our features"
Footer: all pages link to all other pages
```

---

## 7. GOOGLE FORM INTEGRATION

**Live Form URL:**
```
https://docs.google.com/forms/d/e/1FAIpQLSe-GscswDB6LJbkzSgwwD5fRBSFTzXS_laY7xLi7t6uW3ypUg/viewform
```

**Embed on:** Home page (section 1.7, full) and Blog page (section 5.5, compact)

**Iframe embed code:**
```html
<iframe
  src="https://docs.google.com/forms/d/e/1FAIpQLSe-GscswDB6LJbkzSgwwD5fRBSFTzXS_laY7xLi7t6uW3ypUg/viewform?embedded=true"
  width="100%"
  height="520"
  frameborder="0"
  marginheight="0"
  marginwidth="0"
  title="TaskFlow Pro - Join the Community">
  Loading...
</iframe>
```

**Alternative:** Build a custom-styled HTML form that matches the site design, posting to the Google Form endpoint using the form field entry IDs (inspect form source for entry.XXXXXXX IDs).

---

## 8. TECHNICAL SPECIFICATIONS

### 8.1 Recommended Tech Stack

**Option A — Pure HTML/CSS/JS (Google Sites compatible):**
```
HTML5 + CSS3 (CSS variables, grid, flexbox)
Vanilla JavaScript
Google Fonts via CDN
Lucide Icons or Heroicons via CDN
No build step required
```

**Option B — Static Site (Netlify/Vercel):**
```
Next.js 14 (App Router) OR Astro 4
TailwindCSS v3
Framer Motion (animations)
TypeScript
Deploy via Vercel or Netlify
```

### 8.2 File Structure
```
taskflow-pro/
|-- index.html
|-- features.html
|-- pricing.html
|-- about.html
|-- blog.html
|-- blog/
|   |-- post-template.html
|-- assets/
|   |-- css/
|   |   |-- main.css        (global styles + variables)
|   |   |-- components.css  (buttons, cards, nav)
|   |   |-- pages.css       (page-specific overrides)
|   |-- js/
|   |   |-- main.js         (nav scroll, mobile menu)
|   |   |-- animations.js   (scroll reveal, stagger)
|   |   |-- blog-filter.js  (category filtering)
|   |-- images/
|   |   |-- mockups/        (product screenshots)
|   |   |-- avatars/        (team photos/placeholders)
|   |   |-- og-image.png    (social share image)
|   |-- icons/
|       |-- logo.svg
|-- sitemap.xml
|-- robots.txt
```

### 8.3 Performance Targets
```
Lighthouse Performance:    90+
Lighthouse Accessibility:  95+
Lighthouse Best Practices: 90+
Lighthouse SEO:            95+

LCP: < 2.5s
CLS: < 0.1
FID: < 100ms

Images:  WebP format, lazy loading, explicit width/height
Fonts:   Preload critical fonts, font-display: swap
CSS:     Critical CSS inlined in <head>
JS:      defer attribute on all non-critical scripts
```

### 8.4 Accessibility
```
- All images: descriptive alt text
- Colour contrast: 4.5:1 minimum for body, 3:1 for large text
- Keyboard navigation: all elements focusable, visible focus ring
- ARIA labels on nav, icon-only buttons, form fields
- Skip link: "Skip to main content" as first focusable element
- Semantic HTML: nav, main, section, article, aside, footer
- All form inputs have associated <label> elements
```

---

## 9. RESPONSIVE BREAKPOINTS

```css
/* Mobile first */
Default:  320px+   single column
sm:       640px+   wider cards
md:       768px+   2-column layouts
lg:       1024px+  3-column grids, desktop nav
xl:       1280px+  wider content
2xl:      1536px+  max-width containers

Max content width: 1200px (centred, auto margins)
```

---

## 10. ANIMATIONS & INTERACTIONS

### 10.1 Page Load
```
Navbar:      fade in from top (0.3s)
Hero H1:     fade up, delay 0ms
Hero subtext: fade up, delay 100ms
Hero CTA:    fade up, delay 200ms
Hero mockup: slide in from right + fade (0.6s ease-out)
```

### 10.2 Scroll Reveal
```
Target: feature cards, testimonials, pricing cards, blog cards, timeline items
CSS: .reveal { opacity: 0; transform: translateY(24px); transition: 0.5s ease; }
JS:  IntersectionObserver adds .visible { opacity: 1; transform: none; }
Stagger: children delay 100ms each
```

### 10.3 Navigation
```
Mobile:    Slide in from right, overlay darkens page (translateX)
Scroll:    Transparent -> solid #0D1B3E (0.3s transition)
Active:    Underline slides in from left in teal
```

### 10.4 Micro-interactions
```
Buttons:        scale(0.98) on active, lift on hover
Cards:          translateY(-4px) + shadow increase on hover
Pricing toggle: Smooth indicator width transition
FAQ accordion:  max-height smooth open/close
Blog filter:    Fade transition when switching categories
```

---

## 11. CONTENT PLACEHOLDER STRATEGY

Use these until real product screenshots are available:

```html
<!-- Product screenshot placeholder -->
<div style="aspect-ratio:16/9; background:linear-gradient(135deg,#1A6BFF20,#00C9A720);
     border-radius:12px; display:flex; align-items:center; justify-content:center;
     border: 1px solid #1A6BFF30;">
  <span style="color:#1A6BFF; font-size:14px; font-weight:600;">[Product Screenshot]</span>
</div>

<!-- Avatar placeholder -->
<div style="width:48px; height:48px; border-radius:50%; background:#1A6BFF;
     display:flex; align-items:center; justify-content:center; color:white; font-weight:700;">
  AK
</div>

<!-- University logo placeholder -->
<div style="padding:12px 24px; background:#E2E8F0; border-radius:8px;
     font-weight:600; color:#4A5568; font-size:14px;">
  University Name
</div>
```

---

## 12. DEVELOPER CHECKLIST

### HTML
- [ ] All 5 pages created and cross-linked
- [ ] Semantic HTML5 throughout (nav, main, section, article, footer)
- [ ] All meta tags on every page (title, description, OG, Twitter)
- [ ] Schema.org JSON-LD on all pages
- [ ] Canonical URLs set
- [ ] Google Form embedded and functional on Home + Blog
- [ ] All internal links working (see section 6.4)
- [ ] sitemap.xml generated
- [ ] robots.txt present

### CSS
- [ ] CSS custom properties (variables) in :root
- [ ] Mobile-first responsive
- [ ] All breakpoints tested (320, 640, 768, 1024, 1280)
- [ ] No horizontal overflow on any viewport
- [ ] WCAG AA colour contrast on all text
- [ ] Visible focus styles on all interactive elements
- [ ] Animations respect prefers-reduced-motion media query

### JavaScript
- [ ] Mobile hamburger menu working
- [ ] Scroll reveal animations firing correctly
- [ ] Pricing monthly/annual toggle functional
- [ ] Blog category filter working
- [ ] FAQ accordion opening/closing smoothly
- [ ] Zero console errors on all pages

### Performance
- [ ] All images in WebP with lazy loading + explicit dimensions
- [ ] Critical fonts preloaded
- [ ] No render-blocking resources
- [ ] Lighthouse SEO 95+
- [ ] Lighthouse Performance 90+

### Content & SEO
- [ ] Primary keyword in H1 on every page
- [ ] Keywords used naturally in body copy
- [ ] All images have descriptive alt text
- [ ] Internal link map fully implemented
- [ ] Google Form URL correct and embedded

---

## 13. DESIGN INSPIRATION & AESTHETIC DIRECTION

**Style:** Modern SaaS / EdTech — clean and professional but human and approachable.

**Reference products (aesthetic direction only — do not copy):**
- **Linear.app** — clean UI, dark mode elegance, fluid micro-interactions
- **Vercel.com** — bold typography, dark backgrounds, developer minimalism
- **Notion.so** — clean white space, editorial typography, friendly tone
- **Superhuman.com** — premium feel, large bold headings, confident design

**The final design should feel like a premium student product.** Not a toy. Not a corporate enterprise tool. Make a 20-year-old student feel like they have found exactly the right tool for them.

One design rule above all: **every section should earn its place**. No padding, no filler. Every pixel should either convert a visitor or build trust.

---

*End of Prompt.*
*Total pages: 5 | Estimated build time: 4-6 days (single developer) | Google Form: live and embedded*
