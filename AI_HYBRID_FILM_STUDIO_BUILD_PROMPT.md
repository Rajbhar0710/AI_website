# AI Hybrid Film Studio — Coding Agent Build Prompt & Technical Specification

> **How to use this document:** Feed this entire file to a coding agent as the master specification. Every section, copy block, service order, interactive component, media placeholder, and guardrail is derived directly from `AI_Hybrid_Film_Studio_Revised_Website_Developer_Brief.pdf`, using `https://www.adko.in/` as the layout/pacing reference (adapted to a dark, filmmaker-led studio aesthetic).

---

## 1. Agent Role & Core Objective

You are building the official website for an **AI Hybrid Film Studio**—a filmmaker-led production partner that combines live-action filmmaking, production design, AI-assisted creation, and VFX.

**Core Positioning Mandate:**
- Position the studio as a **filmmaking and production partner**, NOT a generic AI agency, SaaS software company, or AI tool vendor.
- Primary tagline: **`STORYTELLING AT ITS CORE. TECHNOLOGY AT ITS EDGE.`**
- Sub-positioning: *A filmmaker-led studio for live-action, AI-enhanced worlds and cinematic production.*
- Layout inspiration: Take structural and video-first pacing inspiration from `adko.in` (full-bleed media, clean service cards, selected works showcase), **but** replace its marketing-agency tone with a restrained, dark, cinematic film-studio aesthetic. 

---

## 2. Recommended Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion or GSAP + ScrollTrigger (restrained, film-like pacing—no bouncy or flashy UI effects)
- **Icons:** Lucide React (minimal, crisp stroke icons)
- **Forms & Uploads:** React Hook Form / native validated state with file-dropzone UI for reference uploads

---

## 3. Visual Design System & Motion Rules

### Color Palette (Restrained Cinematic System)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#0A0A0C` | Primary page background (deep cinema black) |
| `--bg-surface` | `#141519` | Cards, sections, modal surfaces (charcoal) |
| `--bg-elevated` | `#1C1E24` | Hover states, dropdowns, active filters |
| `--text-primary` | `#F4F1EA` | Headlines & primary body (warm white) |
| `--text-secondary` | `#A3A098` | Supporting copy, metadata, captions |
| `--accent-metallic` | `#C4B9A5` | Subtle borders, stage numbers, editorial dividers |
| `--accent-teal` | `#2DD4BF` (muted `#1B8A7E`) | Primary interactive highlights, focus rings, active states |

### Typography
- **Display / Headings:** Confident, modern sans-serif / grotesk (e.g., `Syne`, `Space Grotesk`, or `Plus Jakarta Sans` in uppercase/bold for hero & section hooks).
- **Body:** Clean, highly readable sans-serif (`Inter` or `DM Sans`, `16px–18px`, generous line-height `1.6`).
- **Metadata / Stage Numbers:** Monospace (`JetBrains Mono`) for `01`, `02`, `LIVE-ACTION + AI`, and technical specs.

### Motion Direction
- **Do:** Slow image reveals, subtle scroll-triggered parallax, smooth film-frame transitions, subtle hover zoom (`scale(1.03)` over `500ms`), and scroll-triggered live-action-to-expanded-world reveals.
- **Don't:** Neon glows, particle explosions, matrix rain, bouncy springs, or effects that compete with the film footage.

---

## 4. Media & Video Placeholder Specifications

Because final client footage may be added later, build **dedicated, production-ready media slots** with clean cinematic placeholders (dark gradient + subtle film grain + aspect-ratio container + clear slot label/dimensions) and real `<video>` / `<img>` support:

1. **Hero Showreel (`16:9` Full-Bleed Background):**
   - Muted, looping `<video>` (`autoplay`, `muted`, `loop`, `playsInline`) with a high-res `poster` image and mobile fallback.
   - **No autoplay audio.** Include an optional subtle mute/unmute or "Watch Full Reel" modal trigger.
   - Placeholder: Dark cinematic atmospheric canvas with animated subtle vignette and a `[SHOWREEL VIDEO PLACEHOLDER — 1920x1080 MP4/WEBM]` overlay toggleable via config.
2. **Service Cards (`16:9` or `4:3` Cinematic Stills / Short Muted Loops):**
   - Lazy-loaded poster frames with muted hover-play video loops.
   - Placeholder: 10 distinct dark-toned cinematic still slots labeled by Service `01`–`10`.
3. **Before / After Plate Wipe Slider (`16:9` Interactive Comparison):**
   - Two aligned image/video layers: **Left = Original Live-Action Plate**, **Right = AI-Enhanced / Expanded World Frame**.
   - Interactive draggable handle + keyboard accessibility.
4. **Microdramas & Vertical Series (`9:16` Vertical Video Support):**
   - Mobile-first vertical video cards (`aspect-[9/16]`) inside the Portfolio / Service 04 sections.
5. **Performance Rules:**
   - Use `loading="lazy"` on below-the-fold media, compressed WebM/MP4 formats, and responsive `srcset` for stills.

---

## 5. Navigation & Site Architecture

### Header Navigation (Exact 6 Items + Persistent CTA)
- Logo / Wordmark (Left): **AI HYBRID FILM STUDIO** (or configurable brand mark)
- Nav Links (Center/Right):
  1. `HOME` (`/`)
  2. `ABOUT` (`/about`)
  3. `SERVICES` (`/services` — with dropdown listing Services `01`–`10` in exact order)
  4. `OUR WORK` (`/work`)
  5. `OUR APPROACH` (`/approach`)
  6. `CONTACT` (`/contact`)
- Persistent Header CTA Button: **`START A PROJECT`** (scrolls to or opens `/contact#enquiry`)

### Footer
- Quick links matching the 6 nav items
- Direct **WhatsApp** & **Email** contact links
- Prominent **`START A PROJECT`** CTA
- Privacy & AI likeness/rights compliance note

---

## 6. Homepage (`/`) — Exact Sections & Copy

Build the homepage in this exact narrative flow:

### Section 1: Hero
- **Visual:** Full-width cinematic showreel (live-action/AI hybrid visual—not generic AI animation).
- **Headline (`H1`):** `THE STORY IS REAL. THE WORLD HAS NO LIMITS.`
- **Sub-copy:** `We bring together live-action filmmaking, AI-powered production design and visual effects to create films, campaigns and cinematic worlds that go beyond the ordinary.`
- **Capability Strip:** `AI-ENHANCED FEATURE FILMS | AI HYBRID FILMS | COMMERCIALS | DIGITAL WORLDS`
- **Primary CTA:** `START A PROJECT`
- **Secondary CTA:** `EXPLORE OUR WORK`
- **Hero Supporting Line:** `From a single impossible shot to an entire cinematic world, we help filmmakers and brands turn ambitious ideas into images that feel made for the screen.`

### Section 2: What We Do
- **Heading (`H2`):** `WE DON’T JUST GENERATE VISUALS. WE MAKE THEM BELONG IN THE FILM.`
- **Copy:** `A spectacular environment means nothing if it does not serve the scene. We approach every project through the eyes of filmmakers—considering story, performance, production design, camera, lighting, atmosphere and the final audience experience. AI is one part of the craft. The finished frame is what matters.`

### Section 3: Feature Film Hook + Interactive Before/After Reveal
- **Heading (`H2`):** `YOUR STORY NEEDS A WORLD. NOT EVERY PART OF THAT WORLD NEEDS TO BE BUILT.`
- **Copy:** `A vast kingdom. A creature that has never existed. A city from another era. An environment too ambitious for a conventional location shoot. We help develop and integrate these visual elements into live-action footage, with attention to perspective, lighting, camera language and narrative continuity.`
- **CTA:** `LET’S TALK ABOUT YOUR FILM`
- **Interactive Component (Curiosity Trigger):** Before/After wipe slider showing the live-action plate beside the completed enhanced frame (plus scroll-reveal option: live-action plate first, then expanded environment/creature/set extension).

### Section 4: The Hybrid Advantage
- **Heading (`H2`):** `KEEP THE PERFORMANCE. EXPAND THE POSSIBILITIES.`
- **Copy:** `Some moments need real actors and real cameras. Others benefit from digital environments, AI-generated elements or visual-effects enhancement. We identify the right blend for each project—helping teams explore creative possibilities while making practical production decisions.`

### Section 5: Our Services (Exact Order `01`–`10`)
- Present all 10 services in exact order, **leading with Service 01**.
- Each card includes: Number (`01`–`10`), Title, concise benefit-led description, cinematic still/loop, and **`DISCOVER MORE`** link to `/services/[slug]`.

### Section 6: How We Work
- **Heading (`H2`):** `FILMMAKING FIRST. THE RIGHT TECHNOLOGY SECOND.`
- **Copy:** `Every project follows a creative and technical process shaped around its needs. We do not force every brief into the same AI workflow.`
- Include a visual summary of the 6-stage pipeline linking to `/approach`.

### Section 7: Final Conversion
- **Heading (`H2`):** `WHAT’S THE SCENE YOU’RE TRYING TO CREATE?`
- **Copy:** `Tell us about the film, the shot, the world or the production challenge. Let’s explore what’s possible together.`
- **CTA:** `START A CONVERSATION` (links to or embeds the *"Show us the scene"* enquiry form).

---

## 7. Services Architecture (Exact 10 Services + Landing Pages)

> [!CAUTION]
> **CRITICAL REMOVAL RULE:** Do **NOT** include "AI Pre-visualisation & Film Development" or "Pre-Vis" anywhere in the menu, service cards, service list, portfolio filters, or enquiry dropdown. Planning and look development exist only as steps inside the production approach.

### Exact Service Order (`01`–`10`)
1. **`01` | AI-Enhanced Production Design for Live-Action Films** *(Flagship — must appear first everywhere)*
   - **Tagline:** *Build the world. Preserve the performance. Make the impossible feel photographed.*
   - **Scope:** Feature-film environments, digital sets, creatures, animals and seamless live-action integration.
   - **Landing Page (`/services/ai-enhanced-production-design`):** Include full copy from Brief Section 02:
     - Intro paragraph, 8-item *What we offer* list, *Example* (ancient city beyond the walls / mythical creature), 6-step *How we work*, *Key message for filmmakers*, and dual CTAs: **`DISCUSS YOUR FILM`** & **`EXPLORE OUR CAPABILITIES`**.
2. **`02` | AI Hybrid Advertising & Commercial Films**
   - **Tagline:** *Big ideas. Bigger visual possibilities. Smarter production.*
   - **Scope:** TVCs, digital ads, product films and brand campaigns (7 *What we offer* bullets, Example, 6-step *How we work*).
3. **`03` | AI Hybrid Films**
   - **Tagline:** *Real performances. Expansive worlds. One coherent cinematic vision.*
   - **Scope:** Short films, feature films and web series (7 *What we offer* bullets, Example).
4. **`04` | AI Microdramas & Vertical Series**
   - **Tagline:** *Short episodes. Powerful hooks. Stories that keep viewers watching.*
   - **Scope:** Mobile-first episodic fiction and branded microdramas (8 *What we offer* bullets, 9:16 vertical video showcase).
5. **`05` | AI Film & Video Production Workflows**
   - **Tagline:** *A smarter creative pipeline—from the first brief to the final master.*
   - **Scope:** AI workflow design and execution for repeatable, production-ready content (8 *What we offer* bullets, Example, 6-step *How we work*).
6. **`06` | Virtual Production & Digital Environments**
   - **Tagline:** *Create worlds beyond physical locations.*
   - **Scope:** Virtual sets, digital locations and environment extensions (9 *What we offer* bullets; **must** describe LED-stage production as a partner-delivered capability).
7. **`07` | AI VFX & Environment Enhancement**
   - **Tagline:** *Enhance the frame. Expand the world.*
   - **Scope:** Background creation, set extensions, compositing and visual effects (9 *What we offer* bullets).
8. **`08` | Fully AI-Generated Film Production**
   - **Tagline:** *Entirely new cinematic worlds, created from imagination.*
   - **Scope:** AI-generated short films, trailers and cinematic sequences (6 *What we offer* bullets, 5-step *How we work*).
9. **`09` | Music Videos & Cinematic Visual Content**
   - **Tagline:** *Give the music a world of its own.*
   - **Scope:** Music videos, artist promos, lyric videos and visualisers (6 *What we offer* bullets).
10. **`10` | Corporate, Explainer & Brand Films**
    - **Tagline:** *Make complex ideas clear. Make your brand memorable.*
    - **Scope:** Corporate profiles, product films and explainers (8 *What we offer* bullets).

### Supporting Capabilities (Add-ons Section on `/services`)
- **AI Character & Digital Human Creation:** character development, consistent digital identities, digital presenters and virtual brand ambassadors.
- **AI Animation & Motion Design:** AI-assisted animation, 2D/3D visual content, explainers, motion posters and title sequences.
- **Content Adaptation & Localisation:** multi-language voiceovers, dubbing support, subtitles, regional-language versions and format adaptation.

---

## 8. Portfolio / Our Work (`/work`)

### Portfolio Filters (Exact 7 Categories — No Pre-Vis)
- `All`
- `Feature Film Support`
- `Advertising`
- `Hybrid Films`
- `Microdramas`
- `Workflow`
- `Virtual Production`
- `VFX`

### Case Study Structure
Each case study card/modal/detail page should display:
1. **Creative Challenge**
2. **Production Approach**
3. **What Was Live-Action** vs. **What Was Digitally Created**
4. **Final Result** (video/still + optional before/after plate slider)

---

## 9. About Us (`/about`) & Our Approach (`/approach`)

### About Us Copy
- Headline: *Where filmmaking meets the next generation of production.*
- Include the full 3-paragraph story, **Our belief** (*Storytelling comes first. Technology follows.*), and **Our vision** from Brief Section 06.

### Our Production Approach (6-Stage Table)
Headline: *From the first conversation to the final frame.*
1. `01 STORY & CREATIVE INTENT` — Understand the brief, screenplay, audience, scene objective and filmmaker’s vision.
2. `02 VISUAL DEVELOPMENT` — Establish the look, production-design language, references, characters, environments and shot requirements.
3. `03 PRODUCTION STRATEGY` — Decide what should be captured practically, created with AI, built in 2D/3D or completed through VFX.
4. `04 LIVE-ACTION & AI CREATION` — Capture live-action elements where required and create selected digital environments, assets and sequences.
5. `05 INTEGRATION & FINISHING` — Combine elements through editing, compositing, VFX, colour grading, sound design and quality control.
6. `06 FINAL DELIVERY` — Deliver approved masters and platform versions in the formats agreed for cinema, OTT, television and digital.

### Why Work With Us (6 Pillars)
- Filmmaker’s perspective | Hybrid production thinking | Visual ambition | Practical collaboration | Human creative control | Production realism.

### FAQ Accordion (12 Questions from Brief Section 07)
Include all 12 Q&As verbatim from Section 07 of the PDF (covering AI-enhanced production design, existing live-action footage, historical/fantasy worlds, creatures/animals, matching on-set photography, hybrid vs. fully AI films, workflows, cost realism, virtual production/LED-stage partner model, working with production houses, and not replacing the director/DP/VFX team).

---

## 10. Contact & "Show Us The Scene" Enquiry (`/contact`)

### Interactive Form Fields
- **Name** (required)
- **Company / Role** (e.g., Producer, Director, Agency, Brand)
- **Email** (required)
- **Project Type** (dropdown matching the 10 services, **prioritizing `AI-Enhanced Production Design for Live-Action Films` at the top** with dedicated routing/tag)
- **Production Stage** (e.g., Script / Development, Pre-Production, In Production / Footage Shot, Post-Production)
- **Visual Challenge** (`"What does your scene need?"` — textarea)
- **Optional Reference Upload** (drag-and-drop file input for script excerpt, storyboard, location still, or reference frame)
- **Consent & Privacy Checkbox** (required)
- **Submit CTA:** `START A PROJECT` / `SEND SCENE BRIEF`

### Direct Contact Options
- Dedicated **WhatsApp** quick-action button
- Direct **Email** link

---

## 11. SEO Titles & Content Guardrails

### Required SEO `<title>` Tags
- **Home:** `AI Hybrid Film Studio | AI-Enhanced Filmmaking & Production`
- **Flagship Service (01):** `AI-Enhanced Production Design for Live-Action Films`
- **Workflow Service (05):** `AI Film & Video Production Workflow Services`
- **Advertising (02):** `AI Hybrid Advertising & Commercial Film Production`
- **VFX (07):** `AI VFX, Digital Set Extensions & Environment Enhancement`

### Strict Content Guardrails (Must Enforce in All Copy & Placeholders)
- Do **NOT** position as a generic AI agency, AI software company, or AI tool reseller.
- Do **NOT** market AI subscriptions, AI training, or generic digital marketing.
- Do **NOT** promise fixed cost savings percentages, guaranteed turnaround times, or "perfect" realism.
- Do **NOT** claim owned LED-volume facilities, proprietary tools, awards, client names, or unverified stats.
- Describe LED-stage production transparently as partner-delivered.
