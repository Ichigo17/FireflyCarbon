# RVC Foam Product Showcase - Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based (Industrial/Technical B2B)

**Primary References:**
- Stripe (clean, technical aesthetic with excellent information hierarchy)
- Linear (modern, dark theme with precise spacing)
- Carbon Design System (data-rich, technical applications)

**Rationale:** This B2B technical product requires credibility through precision, clear information architecture, and professional polish. The audience consists of engineers and procurement specialists who value substance over flash.

## Core Design Principles

1. **Technical Credibility:** Industrial precision with scientific accuracy
2. **Information Clarity:** Complex technical data presented accessibly
3. **Professional Confidence:** Dark, sophisticated aesthetic conveying advanced technology
4. **Functional Beauty:** Every element serves a purpose - no decoration for decoration's sake

## Typography

**Font Families:**
- Primary: Inter (Google Fonts) - Clean, technical, excellent readability
- Accent: JetBrains Mono (Google Fonts) - For technical specifications and data points

**Hierarchy:**
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold, tracking-tight
- Section Headlines: text-3xl md:text-4xl lg:text-5xl, font-bold
- Subsection Titles: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, leading-relaxed
- Technical Data: text-sm md:text-base, font-mono
- Labels/Captions: text-xs md:text-sm, uppercase, tracking-wider

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing (within components): 2, 4
- Component internal: 6, 8
- Section padding vertical: 16, 20, 24
- Major sections: 32

**Grid Structure:**
- Container: max-w-7xl mx-auto px-6 lg:px-8
- Content sections: max-w-6xl for full layouts
- Text content: max-w-4xl for readability
- Multi-column grids: 2-4 columns on desktop, always single column on mobile

## Component Library

### Navigation
- Fixed top navigation with blur backdrop (backdrop-blur-md)
- Logo left, navigation center, CTA button right
- Secondary navigation for product categories (sticky below main nav)

### Hero Section
**Layout:** Full-width, 85vh viewport
**Structure:** 
- Left: Headline, subheadline, two CTAs (primary + secondary), key stats row
- Right: Large hero image showing RVC foam material close-up or application
- Background: Subtle gradient overlay with microscopic carbon structure pattern
- Image note: Use high-quality product photography showing the foam's unique structure

### Product Specifications Cards
**Grid:** 3-column (lg), 2-column (md), 1-column (mobile)
**Structure:**
- Icon/visual indicator at top
- Metric/specification in large mono font
- Label below in smaller text
- Subtle border and hover lift effect (translate-y-1)
- Background: Semi-transparent cards (bg-gray-800/50)

### Applications Explorer
**Interactive Filter System:**
- Horizontal pill navigation for categories
- Grid of application cards (2x3 desktop, 1-column mobile)
- Each card: Icon, title, description, "Learn More" link
- Smooth transitions between filtered states

### Technical Comparison Table
**Responsive Table:**
- Horizontal scroll on mobile
- Fixed first column for property names
- Data cells with mono font for numbers
- Zebra striping for readability
- Sticky header row

### Image Gallery
**Masonry-style Grid:**
- 3-column (lg), 2-column (md), 1-column (mobile)
- Varied aspect ratios for visual interest
- Hover overlay with caption and zoom icon
- Lightbox modal on click

### Contact/Inquiry Form
**Two-column Layout (desktop):**
- Left: Form fields (name, email, company, application, message)
- Right: Contact information, response time expectation, office locations
- Large submit button with loading state
- Form validation with inline error messages

### Footer
**Four-column Grid:**
- Column 1: Logo, brief description, social media icons
- Column 2: Quick Links (Products, Applications, Resources)
- Column 3: Resources (Downloads, Technical Docs, Case Studies)
- Column 4: Contact info, newsletter signup
- Bottom: Copyright, legal links

## Images

**Hero Image:** High-resolution photograph of RVC foam material showing its distinctive open-cell structure - should be dramatic, well-lit, showcasing the material's unique porosity. Position: Right side of hero, occupying ~50% width.

**Application Images:** Real-world usage photos across different industries (aerospace, filtration, energy storage). Use in application explorer cards and gallery section.

**Product Gallery:** Close-up shots of different foam grades, cross-sections showing internal structure, size comparison images, before/after in applications.

**Technical Diagrams:** Simplified illustrations showing foam properties (porosity, conductivity, thermal resistance) - these should be clean, icon-style graphics rather than photos.

## Interaction Design

**Minimal Animations:**
- Fade-in on scroll for section reveals (subtle, 200ms)
- Hover states: slight scale (1.02) or lift (translate-y) on cards
- Smooth transitions (150-200ms) for interactive elements
- No parallax or complex scroll effects

**Micro-interactions:**
- Filter buttons: background color change + subtle scale
- Download buttons: icon animation on hover
- Form inputs: border color shift on focus
- CTA buttons: Background blur effect when over images

## Accessibility

- Maintain WCAG AA contrast ratios on dark backgrounds
- All interactive elements minimum 44px touch target
- Focus states clearly visible with outline
- Semantic HTML throughout (proper heading hierarchy)
- Alt text for all images, especially technical diagrams
- Form labels properly associated with inputs

## Page Structure

1. **Hero Section** - Product introduction with striking imagery
2. **Key Benefits Strip** - 4-column quick facts/stats
3. **What is RVC Foam** - Detailed explanation with supporting visuals
4. **Advantages & Features** - Icon-based feature grid (3x2)
5. **Applications Explorer** - Interactive filterable section
6. **Technical Specifications** - Comparison table with downloadable data
7. **Image Gallery** - Portfolio of applications and products
8. **Resources** - Downloadable brochures and technical documents
9. **Contact/Inquiry** - Lead generation form with context
10. **Footer** - Comprehensive navigation and information

This design creates a professional, information-rich experience that serves both quick scanners and deep researchers while maintaining visual sophistication appropriate for advanced materials technology.