# ACC Ratings — Premium Animation & 3D Upgrade

Transform the site from "polished static" to **"interactive pitch deck"** — the website itself becomes the pitch for why ACC Ratings is world-class.

---

## Design Philosophy

> "This website IS the pitch — my pitch to ACC Ratings, and ACC Ratings' pitch to their customers."

Every section should **earn attention through motion**, not just occupy space:
- **Hero**: Immersive 3D scene that makes visitors stop and look
- **Scroll journey**: Each section reveals like a presentation slide
- **Parallax depth**: Layers move at different speeds, creating cinematic depth
- **Micro-interactions**: Cards tilt, stats count up, elements respond to cursor

---

## Proposed Changes

### New Dependencies

#### [NEW] @react-three/fiber, @react-three/drei, three
- React Three Fiber for the 3D floating geometric object in the hero
- Drei provides helpers (Float, MeshDistortMaterial, Environment, Stars, etc.)
- Three.js is the underlying 3D engine

---

### Hero Section — Complete Overhaul

#### [MODIFY] [Hero.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/components/sections/Hero.tsx)

**Current**: Static gradient background with CSS mesh blobs  
**Upgraded to**:
1. **Live 3D particle/star field background** using React Three Fiber — a slowly rotating field of golden particles that creates a "financial cosmos" feel
2. **Floating 3D geometric object** — a golden icosahedron (faceted gem) that slowly rotates and distorts, representing "multifaceted advisory expertise". Positioned to the side of hero content on desktop, above on mobile
3. **Animated stat counters** that count up from 0 when they scroll into view
4. **Parallax text layers** — heading and subtext move at slightly different scroll speeds
5. **Mouse-reactive gradient** — background subtly responds to cursor position

#### [NEW] [HeroScene.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/components/three/HeroScene.tsx)
- React Three Fiber Canvas with the 3D scene
- Floating icosahedron with `MeshDistortMaterial` (gold tint)
- `Stars` component for particle background
- `Float` wrapper for gentle bobbing animation
- Responsive — hidden on very small screens, canvas size adapts

#### [NEW] [AnimatedCounter.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/components/animations/AnimatedCounter.tsx)
- Number that animates from 0 to target value when in viewport
- Uses Framer Motion's `useMotionValue` + `useSpring`
- Supports suffix ("+", "Cr+", etc.)

---

### Scroll Animations — Motion Scrolling Throughout

#### [MODIFY] [FadeIn.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/components/animations/FadeIn.tsx)
- Add `ScrollParallax` component: wraps children with scroll-linked Y translation
- Add `ScaleOnScroll` component: elements subtly scale as they enter/exit viewport
- Existing `FadeIn`, `StaggerChildren`, `StaggerItem` remain unchanged

#### [MODIFY] [page.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/app/page.tsx)
- Convert to `"use client"` 
- Add `useScroll` + `useTransform` for overall scroll progress
- Add a scroll progress indicator (thin gold line at top of page)

---

### Section-Level Enhancements

#### [MODIFY] [TrustBar.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/components/sections/TrustBar.tsx)
- Add infinite horizontal marquee animation for client logos (auto-scrolling)
- Logos continuously slide left, creating a premium "social proof ticker"

#### [MODIFY] [ServicesGrid.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/components/sections/ServicesGrid.tsx)
- Add **3D tilt effect** on hover using CSS `perspective` + `rotateX/Y` (no Three.js needed)
- Cards tilt toward cursor position on hover, creating depth

#### [MODIFY] [WhyAccPreview.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/components/sections/WhyAccPreview.tsx)
- Wrap cards with `ScrollParallax` for staggered depth effect
- Cards at edges move slightly faster/slower than center

#### [MODIFY] [ProcessSteps.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/components/sections/ProcessSteps.tsx)
- Add a connecting **animated line** between steps that draws as you scroll
- Step numbers animate in with scale + rotation

#### [MODIFY] [AboutPreview.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/components/sections/AboutPreview.tsx)
- Left/right columns slide in from opposite sides with parallax offsets
- Highlight cards get the same 3D tilt hover as service cards

#### [MODIFY] [CTASection.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/components/sections/CTASection.tsx)
- Add animated radial pulse behind the CTA (like a beacon)
- Text scales slightly as it scrolls into view

#### [MODIFY] [globals.css](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/app/globals.css)
- Add CSS for 3D tilt card effect (`perspective`, `transform-style: preserve-3d`)
- Add keyframes for marquee animation
- Add animated connecting line styles
- Add scroll progress bar styles
- Add radial pulse animation

---

### New Utility Components

#### [NEW] [TiltCard.tsx](file:///c:/Users/KIIT/Documents/Antigravity_Projects/Accratings/accratings/src/components/animations/TiltCard.tsx)
- Wrapper component that adds mouse-following 3D tilt to any card
- Uses `onMouseMove` to calculate tilt angles from cursor position
- Smooth spring transition via Framer Motion
- Glare/shine effect follows cursor

---

## What DOESN'T Change
- No changes to page routing, data layer, inner pages, blog, contact, or footer
- The Navbar stays exactly as-is
- All content and copy remains the same
- Mobile experience remains clean — 3D/heavy animations gracefully degrade

---

## Performance Safeguards

| Concern | Mitigation |
|---------|-----------|
| 3D scene on mobile | Reduce particle count, simpler geometry on mobile |
| Three.js bundle size | Dynamic import with `next/dynamic` + `ssr: false` |
| Layout shift | Fixed canvas dimensions, proper loading states |
| Battery drain | `frameloop="demand"` on Three.js canvas when not in viewport |

---

## Verification Plan

### Automated Tests
- `npm run build` — clean build with no errors
- Browser verification of all homepage sections

### Visual Verification
- Capture before/after screenshots
- Verify 3D scene renders and rotates
- Verify scroll animations trigger correctly
- Check mobile responsiveness
- Ensure no jank or layout shifts

---

> [!IMPORTANT]
> **3D Object Choice**: I'm proposing a golden icosahedron (20-faced geometric solid) with distortion material. This conveys "multi-faceted expertise" and looks premium without being gimmicky. If you'd prefer a different shape (globe, diamond, abstract ring), let me know.

> [!NOTE]
> **Performance**: The 3D scene will be dynamically imported so it doesn't affect initial page load. On devices that can't handle WebGL, it falls back gracefully to the existing gradient background.
