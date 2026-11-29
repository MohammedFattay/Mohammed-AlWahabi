---
name: Al-Wahhabi Real Estate Prestige
colors:
  surface: '#fcf9f1'
  surface-dim: '#dcdad2'
  surface-bright: '#fcf9f1'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3eb'
  surface-container: '#f1eee6'
  surface-container-high: '#ebe8e0'
  surface-container-highest: '#e5e2da'
  on-surface: '#1c1c17'
  on-surface-variant: '#44474c'
  inverse-surface: '#31312b'
  inverse-on-surface: '#f3f1e9'
  outline: '#75777d'
  outline-variant: '#c5c6cd'
  surface-tint: '#525f75'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#0e1c2f'
  on-primary-container: '#77849c'
  inverse-primary: '#bac7e1'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#00210c'
  on-tertiary-container: '#389556'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3fe'
  primary-fixed-dim: '#bac7e1'
  on-primary-fixed: '#0e1c2f'
  on-primary-fixed-variant: '#3a475c'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#99f7ae'
  tertiary-fixed-dim: '#7dda94'
  on-tertiary-fixed: '#00210c'
  on-tertiary-fixed-variant: '#005226'
  background: '#fcf9f1'
  on-background: '#1c1c17'
  surface-variant: '#e5e2da'
  fal-gold: '#C8A864'
  fal-gold-light: '#F4EDE0'
  navy-deep: '#081220'
  whatsapp-green: '#157A3F'
  whatsapp-hover: '#116333'
  warm-ivory: '#FDFBF7'
  card-border: rgba(197, 160, 89, 0.22)
  surface-elevated: '#FFFFFF'
typography:
  display-hero:
    fontFamily: IBM Plex Sans
    fontSize: 44px
    fontWeight: '700'
    lineHeight: 60px
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: IBM Plex Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: IBM Plex Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 44px
  headline-lg-mobile:
    fontFamily: IBM Plex Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 34px
  headline-md:
    fontFamily: IBM Plex Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: IBM Plex Sans
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 22px
  label-md:
    fontFamily: IBM Plex Sans
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  caption:
    fontFamily: IBM Plex Sans
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.375rem
  space-sm: 0.75rem
  space-md: 1.25rem
  space-lg: 2rem
  space-xl: 3rem
---

## Brand & Style

This design system establishes a high-end, authoritative digital portal for certified Saudi real estate broker and marketing communications specialist Mohammed Al-Wahhabi. The interface balances luxury real estate advisory with official credibility (Fal License 1100008160). 

The aesthetic is **Modern Royal Minimalism** paired with corporate architectural structure. It reflects deep trust, premium real estate valuation, and institutional rigor tailored to high-net-worth property owners, institutional buyers, and fellow licensed brokers in Riyadh and the wider Kingdom. The emotional response is one of confidence, discretion, legal assurance, and seamless digital accessibility.

## Colors

The palette is anchored by `#0B192C` (Deep Royal Navy), delivering commanding gravitas and institutional safety. Accents of `#C5A059` and `#C8A864` (Prestige Gold) introduce refined luxury, demarcating badges, license verifications, and key interactive outlines. 

Action points dedicated to instant communication and real estate inquiries use `#157A3F` (Official WhatsApp Green), creating high-converting touchpoints that remain visually harmonious. 

Surfaces steer away from stark digital white; backgrounds default to `#F7F4EC` and `#FDFBF7` (Warm Pearl Ivory), instilling warmth and tactile quality reminiscent of luxury print stationery.

## Typography

The typography leverages **IBM Plex Sans** (with full Arabic glyph fidelity via IBM Plex Sans Arabic). It carries structured corporate elegance, eliminating childish roundness in favor of crisp terminals and balanced vertical proportions. 

All headings and labels prioritize Arabic text direction (`dir="rtl"`) with generous vertical line heights to ensure diacritics and complex character connections breathe naturally. Numerical values (license IDs, phone numbers, prices, and metrics) are styled with high tabular clarity.

## Layout & Spacing

The portal adheres to a centered maximum content container of `1200px` on desktop, utilizing a 12-column layout for dashboard tools and property showcases, and a single focused vertical spine (`680px` maximum width) for the personal link portal and high-conversion bio view. 

- **Desktop (1024px+):** Generous margins (`3rem`), 24px column gutters, allowing simultaneous rendering of broker credentials, Fal licensing proofs, interactive listings grid, and direct inquiry docks.
- **Tablet (768px - 1023px):** 2-column card structures with fluid gutters (`1.5rem`).
- **Mobile (< 768px):** Single-column layout with pinned bottom contact bars, strict `1rem` edge padding, and thumb-friendly minimum tap heights of 52px.

## Elevation & Depth

Visual depth is achieved through **ambient warm shadows** combined with hairline metallic borders rather than heavy drop-shadows.

1. **Base Tier (Ground):** Ivory background `#F7F4EC` providing gentle warmth.
2. **Surface Tier (Cards & Accordions):** Solid white `#FFFFFF` or pale pearl `#FDFBF7` with a subtle 1px border of `rgba(197, 160, 89, 0.25)`.
3. **Elevated Tier (Active Cards, WhatsApp Quick Bar):** Box shadow of `0 10px 25px -5px rgba(11, 25, 44, 0.08), 0 8px 10px -6px rgba(11, 25, 44, 0.04)`.
4. **Hero Accents:** Subtle gold-tinted glow `0 0 20px rgba(197, 160, 89, 0.15)` applied behind profile badges and certified Fal license shields.

## Shapes

The design system deploys a structured, refined curve profile (`roundedness: 2` — `0.5rem` / 8px default, scaling to `1rem` / 16px on outer cards and modal dialogs). 

Buttons and link cards feature softened, architectural corners (12px to 14px) to retain serious authority without feeling blocky. Avatar frames utilize subtle circular or rounded squircle geometries with 2px gold containment rims.

## Components

### Hero Profile & Identity Header
- **Avatar:** Circular profile presentation enclosed in a 3px dual-ring border of Navy (`#0B192C`) and Gold (`#C5A059`).
- **Verification Pill:** Displays the Fal License number (`1100008160`) with an authentic seal icon, set in gold badge styling (`#F4EDE0` background, `#C5A059` border, `#0B192C` text).
- **Titles & Accreditations:** Clear hierarchical stack with Broker Name in `headline-lg`, followed by specialized credential pills (Master's in Marketing & Advertising).

### Primary Action Buttons
- **Direct WhatsApp Conversion:** Bold green button (`#157A3F`) featuring pure white typography, WhatsApp SVG glyph, full-width thumb target, and smooth dark-green hover transition (`#116333`).
- **Active Real Estate Listings Button:** Rich Navy (`#0B192C`) fill with gold accent icon box and listing count counter badge (`17`).

### Interactive Service & Accordion Cards
- **Structure:** Expansive card modules featuring smooth chevron transitions for categories: "Didn't find what you are looking for?", "Publish your property request", "Submit listing for sale", and "Brokerage services".
- **Styling:** White surface background, 1px gold hairline border, 16px internal padding, and leading contextual icons in navy/gold duotone.

### Quick Links & Action Chips
- **Grid Chips:** Small modular cards for "Today's Auctions", "Consultation Booking", "Real Estate Academy", and "Exclusive Insights" with subtle hover lift and gold border brightening.
- **Direct Phone Dial:** Dedicated pill featuring prominent monospace-aligned contact digits (`0580231330`) with high-contrast copy button.

### Social & Authority Dock
- **Icons:** Unified circular glyphs for LinkedIn, TikTok, Instagram, YouTube, and X (formerly Twitter), rendered in disciplined monochrome navy or native branded rings with micro-interaction pop on hover.

### Legal & Regulatory Footer
- Standardized Arabic footer citing official licensing, freelancing registration (`FL-277285790`), privacy policies, and REGA regulatory adherence with clean, understated caption typography.