# Spider-Verse Unfolded

ULTIMATE MASTER PROMPT

Build a Cinematic Spider-Man Movie Landing Page with Premium Scroll-Driven Animation

Build a highly polished, cinematic Spider-Man movie landing page inspired by the uploaded reference video.

The uploaded reference video is the PRIMARY REFERENCE for the animation language, pacing, composition, transitions, layering, and overall cinematic feel.

The written specification below defines the exact visual and interaction requirements.

Do NOT create a generic movie website.

Do NOT create a generic SaaS landing page.

Do NOT use basic fade-in animations everywhere.

The result should feel like a premium creative-agency/Awwwards-level movie website with sophisticated motion design.

1. CORE CREATIVE DIRECTION

The website should feel:

cinematic

dark

mysterious

premium

editorial

immersive

dramatic

modern

interactive

slightly experimental

Visual inspiration:

premium movie promotional websites

Marvel cinematic branding

editorial magazine layouts

creative agency websites

Awwwards-style interactive websites

modern motion-design portfolios

The website should feel like a movie poster transformed into an interactive digital experience.

The most important elements are:

Massive typography

Spider-Man mask/character image

Layered composition

Sticker collage

Cinematic movement

Smooth scrolling

Depth/parallax

Scroll-driven transitions

Micro-interactions

Atmospheric background motion

2. TECHNOLOGY

Build using:

Next.js

React

TypeScript

Tailwind CSS

GSAP

GSAP ScrollTrigger

Lenis smooth scrolling

Use CSS transforms wherever possible.

Prefer:

transform

translate3d

scale

rotate

rotateX

rotateY

opacity

clip-path

Avoid unnecessary layout-triggering properties such as:

top

left

width

height

margin

padding

during animation.

All major animations should be GPU-friendly and target smooth 60fps performance.

3. PAGE STRUCTURE

Create the following experience:

Cinematic page loader

Fixed/minimal navigation

Full-screen hero

Introduction/story section

Cinematic image section

Powers & abilities section

Large horizontal typography section

Gallery section

Latest/news section

Final CTA

Minimal footer

The hero should be the strongest visual moment.

4. COLOR SYSTEM

Primary background:

#0A0A0A

Secondary dark tones:

#111111
#151515
#050505

Primary text:

#FFFFFF

Muted text:

#8A8A8A

Spider-Man red accent:

#E10600

Optional darker red:

#8B0000

Use red sparingly.

Red should primarily appear in:

outlines

highlighted words

buttons

small details

interaction states

glow effects

decorative elements

Do NOT make the entire website red.

5. HERO LAYOUT

Create a full-bleed cinematic hero section.

The hero should occupy approximately one full viewport height on desktop.

Use a dark navy-black/black background.

Background should contain:

extremely subtle dot-grid texture

subtle film grain

very faint noise

slow-moving spotlight gradient

extremely low-opacity atmospheric texture

The background movement must be barely noticeable.

It should add atmosphere rather than distract.

6. NAVIGATION

Create a minimal top navigation.

LEFT

Hamburger menu icon.

Three thin horizontal lines.

On hover:

lines subtly expand

accent color can transition toward Spider-Man red

RIGHT

Create a pill-shaped search control.

Rounded capsule shape.

Contains:

magnifying glass icon

Optional placeholder:

SEARCH

Keep it compact.

The navigation should initially be transparent.

As the user scrolls:

slightly darken background

add subtle backdrop blur

reduce opacity of surrounding elements

maintain premium minimal styling

Do not create a traditional large navigation bar.

7. HERO TYPOGRAPHY

The hero's dominant element must be:

SPIDER-MAN

Use an extremely large condensed display font.

Preferred:

Anton

Bebas Neue

Archivo Black

Oswald

Use:

font-weight: 800–900

Desktop:

font-size:

clamp(5rem, 14vw, 16rem)

Letter spacing:

approximately:

-0.05em

The typography should be so large that it may partially extend outside the viewport.

This is intentional.

The title should visually behave like a physical graphic poster rather than normal website text.

8. SPIDER-MAN IMAGE LAYERING

This is extremely important.

Place a large Spider-Man mask/character image in the center of the hero.

The image must sit ON TOP of the middle portion of:

SPIDER-MAN

Layer order:

BACKGROUND
↓
ATMOSPHERE
↓
SPIDER-MAN TITLE
↓
RADIAL DARK GLOW
↓
SPIDER-MAN IMAGE
↓
STICKERS / FOREGROUND ELEMENTS

The text should visibly appear to pass behind the Spider-Man mask.

Use z-index layering.

Do NOT place the character above or below the entire title.

The mask must physically overlap the center letters.

Create a subtle radial dark gradient behind the character so the image blends naturally into the background.

The image should feel like it is emerging from darkness.

9. HERO IMAGE APPEARANCE

The Spider-Man image should be:

high resolution

dramatic

realistic

cinematic

sharply detailed

professionally lit

Use subtle rim lighting.

The background around the character should remain dark.

Do not use a bright rectangular image background.

Prefer:

transparent PNG

cutout

masked image

image with dark background blending

The image should visually integrate with the hero.

10. HERO LOAD ANIMATION

The initial page load must feel cinematic.

Sequence:

PHASE 1 — BACKGROUND

Start from almost complete black.

Gradually reveal:

background texture

spotlight

hero atmosphere

Duration:

1–1.5 seconds

PHASE 2 — TITLE

Split:

SPIDER-MAN

into individual characters or words.

Each character begins:

opacity: 0
y: 80px
scale: 0.95
rotateX: 20deg

Animate toward:

opacity: 1
y: 0
scale: 1
rotateX: 0

Stagger:

approximately 50ms per character.

Use:

power3.out

The animation should feel like the letters are physically rising into position.

PHASE 3 — MASK

After the title has substantially appeared:

Spider-Man image starts:

opacity: 0
scale: 0.90
y: 20px

Animate to:

opacity: 1
scale: 1
y: 0

Duration:

1–1.4 seconds

Use:

power3.out

The mask should appear to emerge from behind the typography.

PHASE 4 — STICKERS

After the title and mask are established:

animate stickers individually.

Start:

scale: 0
opacity: 0
rotation: random

Overshoot:

scale: 1.1

Then settle:

scale: 1

Stagger:

approximately 100ms

Each sticker should have a slightly different rotation.

11. STICKER COLLAGE

Scatter small postcard/scrapbook-style graphics around the Spider-Man mask.

Examples:

I ❤️ NY

NYC

city stamps

travel tags

postage marks

handwritten labels

small typography stickers

circular stamps

tiny Spider-Man-related graphic elements

Each should feel manually positioned rather than perfectly aligned.

Use slight rotations:

-8deg

-4deg

3deg

7deg

-2deg

Avoid excessive clutter.

The composition must remain balanced.

12. STICKER HOVER

Desktop hover behavior:

transform:

translateY(-4px)
scale(1.05)

Add a subtle shadow.

Transition:

250–400ms

Use:

cursor: pointer

Do NOT use huge rotations or dramatic movement.

The sticker should feel like a physical paper object being lifted.

13. HOVER SPEECH BUBBLE

Place a small speech bubble near one sticker.

Text:

"HOVER"

The bubble should feel hand-drawn/editorial.

Animation:

continuous gentle bob.

Movement:

translateY:

0 → -3px → 0

Duration:

2–3 seconds

Ease:

ease-in-out

Infinite loop.

Keep this animation subtle.

14. LEFT HERO CONTENT

Below/alongside the main title on the left side:

Create:

VIEW PREVIEWS

Then display two small video preview thumbnails.

Each thumbnail contains:

cinematic still

rounded or slightly editorial corners

play button

subtle dark overlay

small label if appropriate

Hover behavior:

image scale:

1 → 1.03

Play icon:

subtle pulse

Overlay becomes slightly brighter.

The thumbnails should feel like mini movie previews.

15. RIGHT HERO QUOTE

On the right side of the hero:

Create an italicized editorial quote:

"With great POWER comes great RESPONSIBILITY"

Make:

POWER

and

RESPONSIBILITY

bold and Spider-Man red.

Typography should be elegant and editorial.

Use a relatively narrow width.

Do not make the quote too large.

It should balance the massive hero title.

16. LEARN MORE BUTTON

Below the quote:

Create an outlined pill-shaped button:

LEARN MORE

Style:

transparent background
thin white border
slightly rounded/pill shape

Hover:

border becomes brighter

subtle red tint

glow increases

text slightly shifts

light sweep passes from left to right

The light sweep should be a pseudo-element moving across the button.

Do not use a generic scale animation only.

17. DECORATIVE SPIDER

Near the right edge:

Place a tiny decorative spider hanging from a thin vertical thread.

Thread:

1px line.

Spider:

small silhouette/illustration.

Animation:

gentle pendulum.

Rotation:

-5deg → +5deg → -5deg

Duration:

approximately 4 seconds.

Ease:

ease-in-out

Infinite.

The thread should have a subtle shimmer/pulse.

This element should feel like a tiny easter egg.

18. HERO MOUSE PARALLAX

When the mouse moves over the Spider-Man mask:

Create a subtle 3D tilt.

Calculate cursor position relative to the image.

Apply:

rotateX()
rotateY()

Maximum:

approximately ±6 degrees.

Example:

mouse left:

rotateY(-6deg)

mouse right:

rotateY(6deg)

mouse top:

rotateX(6deg)

mouse bottom:

rotateX(-6deg)

Use smooth interpolation.

The effect should feel like a premium 3D poster.

Do NOT make it rotate aggressively.

Reset smoothly when the cursor leaves.

Disable this behavior on:

touch devices

mobile devices

prefers-reduced-motion

19. HERO SCROLL ANIMATION

This is one of the most important parts.

Use GSAP ScrollTrigger.

Pin the hero while the user scrolls through the initial cinematic sequence.

As scrolling begins:

TITLE

Move horizontally.

Example:

x:

0 → -20vw

MASK

Scale:

1 → 1.15

Move:

y:

0 → -40px

STICKERS

Different layers move at different speeds.

Some move:

x: -5vw

Others:

x: +5vw

Some:

y: -50px

This creates depth.

20. HERO CAMERA EFFECT

Create the illusion that the website camera is slowly moving through the hero.

As scroll progresses:

title moves away

mask grows slightly

background moves in the opposite direction

stickers drift at different speeds

foreground elements move slightly faster

The result should resemble a cinematic camera push-in.

Do not make every object move equally.

Different speeds are essential.

21. HERO EXIT TRANSITION

When the user reaches the end of the hero:

Do NOT abruptly remove the hero.

Instead:

Hero title moves further away

Spider-Man image slightly scales down

Hero background darkens

Next section begins appearing underneath

Hero opacity gradually decreases

Next section rises into prominence

Use:

scale
opacity
translate
clip-path
blur

to create the transition.

The transition should feel continuous.

22. INTRODUCTION SECTION

Create a premium editorial introduction.

Small label:

01 — THE STORY

Then a huge statement.

Example:

"EVERY CITY HAS A HERO."

Use oversized typography.

As the user scrolls into this section:

label fades in

heading reveals line by line

supporting copy fades in afterward

Use:

y: 80px → 0
opacity: 0 → 1
blur: 8px → 0

The blur should be extremely subtle.

23. CINEMATIC IMAGE SECTION

Create a large full-width cinematic image.

Initially:

scale: 1.12
opacity: 0.75

As it enters:

scale: 1
opacity: 1

Use subtle parallax.

Overlay small editorial metadata:

NEW YORK
01 / 04

The image should feel like a movie still.

24. POWERS & ABILITIES

Create:

POWERS & ABILITIES

as a massive section heading.

Then create four feature rows:

01 — SUPER STRENGTH
02 — SPIDER SENSE
03 — WALL CRAWLING
04 — WEB SHOOTING

Each row should have:

number

title

short description

visual/image

Use an editorial layout instead of conventional cards.

25. FEATURE ROW ANIMATION

Each row starts:

opacity: 0
y: 80px

Title uses a clip-path reveal:

inset(0 100% 0 0)

to:

inset(0 0% 0 0)

Image enters slightly afterward.

Use stagger.

Rows should animate when they enter the viewport.

Do not animate all rows simultaneously.

26. HORIZONTAL TYPOGRAPHY SECTION

Create a huge typography section.

Example:

WITH GREAT POWER

The text should be much wider than the viewport.

Connect its movement to scroll progress.

Scroll down:

x:

20vw → -35vw

Scroll up:

reverse naturally.

Use:

ScrollTrigger scrub.

The movement should feel smooth and elastic without becoming bouncy.

27. GALLERY

Create an asymmetric editorial gallery.

Do not use a standard equal grid.

Use different:

image sizes

positions

aspect ratios

spacing

Some images can slightly overlap.

Images should reveal using:

clip-path

and

scale

animations.

28. GALLERY HOVER

On desktop:

Image:

scale:

1 → 1.05

Overlay:

opacity:

0 → 0.15

Optional cursor text:

VIEW

Keep it subtle.

29. NEWS / LATEST SECTION

Create a cinematic editorial news section.

Each item:

image
number
date
title
arrow

Example:

01
JUNE 2026
THE AMAZING RETURN

Use large typography.

On hover:

image slightly zooms

arrow moves right

title shifts slightly

underline expands

30. FINAL CTA

Create a large dramatic final section.

Example:

"WITH GREAT POWER
COMES GREAT
RESPONSIBILITY."

Large typography.

Highlight:

POWER
RESPONSIBILITY

in red.

Add CTA:

ENTER THE WORLD

Use the same premium button treatment.

31. FOOTER

Keep the footer minimal.

Include:

SPIDER-MAN

Navigation

Social links

Copyright

Do not overcrowd the footer.

32. BACKGROUND MOTION

Create extremely subtle ambient motion.

DOT GRID

Very low opacity.

Slowly drift horizontally/vertically.

FILM GRAIN

Very subtle looping noise.

SPOTLIGHT

Large radial gradient slowly moves across the background.

Movement should take:

15–30 seconds.

All of this should remain barely visible.

The user should feel atmosphere without consciously noticing the animation.

33. PAGE LOADER

Create a cinematic loading screen.

Background:

#050505

Center:

Spider-Man logo/wordmark.

Optional loading percentage.

Example:

00
15
38
67
100

When loading completes:

The loader should exit using a dramatic clip-path reveal.

Example:

clip-path:

inset(0 0 100% 0)

or a horizontal split.

Then reveal the hero.

Keep total loader time short.

Do not force an artificial long loading delay.

34. CUSTOM CURSOR

Desktop only.

Create a small custom cursor.

Default:

small circular dot.

When hovering over interactive elements:

expand.

Examples:

VIEW
HOVER
OPEN

The cursor should smoothly interpolate.

Disable custom cursor on:

mobile
touch devices
prefers-reduced-motion

Never interfere with normal browser interactions.

35. SMOOTH SCROLLING

Use Lenis.

Scrolling should feel:

smooth
weighted
cinematic
controlled

Do not make it excessively slow.

GSAP ScrollTrigger must synchronize correctly with Lenis.

36. RESPONSIVE DESIGN

Desktop:

Use full cinematic composition.

Tablet:

Reduce title size and simplify sticker positioning.

Mobile:

Stack content intelligently.

Order:

Hero title
Spider-Man image
quote
CTA
video previews

Do not simply shrink the desktop layout.

Mobile must have its own composition.

Use:

clamp()

for typography.

Example:

font-size:

clamp(4rem, 20vw, 12rem)

Prevent horizontal overflow.

37. MOBILE ANIMATION

On mobile:

Disable:

cursor-follow effects

3D tilt

excessive parallax

unnecessary background movement

Keep:

text reveals

image reveals

section transitions

subtle scale effects

smooth scrolling

Animation intensity should be reduced.

38. ACCESSIBILITY

Respect:

prefers-reduced-motion.

When enabled:

Disable:

mouse parallax

3D tilt

spider swing

background drift

excessive scroll transforms

grain animation

Replace them with simple opacity/transform transitions.

Maintain:

readable text

strong contrast

keyboard accessibility

visible focus states

semantic HTML

meaningful alt text

accessible buttons

39. PERFORMANCE

Optimize aggressively.

Use:

transform
opacity
will-change

only where necessary.

Lazy-load images below the fold.

Use:

WebP / AVIF

where possible.

Avoid continuously animating expensive CSS filters.

Do not create hundreds of DOM elements for decorative effects.

The page must remain smooth on normal laptops and modern phones.

40. ANIMATION HIERARCHY

Do NOT animate everything.

Use this priority:

PRIMARY

Hero title
Spider-Man image
Hero transition

SECONDARY

Large images
Section headings
Horizontal typography

TERTIARY

Stickers
Buttons
Video thumbnails
Spider decoration

AMBIENT

Noise
Grid
Spotlight

This hierarchy is critical.

The page should feel sophisticated rather than chaotic.

41. ANIMATION EASING

Preferred:

power2.out
power3.out
power4.out
expo.out

For continuous movement:

easeInOut

Avoid excessive:

bounce
elastic
back.out

The animation should feel cinematic and expensive.

42. TIMING GUIDELINES

Hero title:

~50ms character stagger

Mask:

after title begins

Sticker:

~100ms stagger

Micro interactions:

250–500ms

Large image reveal:

800–1200ms

Section transitions:

800–1500ms

Ambient animations:

4–30 second loops

The animation timing should feel intentional.

43. IMPORTANT — REFERENCE VIDEO

Use the uploaded video as a motion reference.

Study:

how the composition enters

how elements overlap

how the camera feels like it moves

how typography behaves

how images scale

how sections transition

how much movement is used

how long transitions last

how negative space is maintained

Do NOT reproduce the video itself.

Do NOT create a video player as the website.

Recreate the underlying interactive website experience represented by the reference.

44. DO NOT MAKE THESE MISTAKES

Do NOT create:

generic hero with centered text

ordinary navbar

basic fade-in animations

generic card grids

excessive rounded cards

excessive glassmorphism

random gradients

excessive red

cartoon-style Spider-Man graphics

unnecessary 3D effects

excessive motion

slow unusable scrolling

horizontal page overflow

animations that cause layout shifts

The design must remain premium and restrained.

45. FINAL QUALITY BAR

The final result should look like it was created by a professional creative studio specializing in interactive websites.

It should feel comparable to:

Awwwards-winning websites

premium movie campaigns

high-end editorial websites

cinematic interactive portfolios

The user should immediately notice:

TYPOGRAPHY → IMAGE → DEPTH → MOTION → STORY

rather than:

CARDS → BUTTONS → GENERIC SECTIONS

46. IMPLEMENTATION PROCESS

Before coding:

Study the uploaded reference video.

Identify the hero composition.

Identify every visual layer.

Identify the entrance animation sequence.

Identify the scroll choreography.

Identify the transition between hero and next section.

Define the GSAP timeline.

Define which animations are load-based and which are scroll-based.

Define desktop and mobile behavior.

Then implement.

Build the website as a real functioning interactive page.

Do not create a static visual mockup.

Do not fake the animations with screenshots or prerecorded video.

The animations must be implemented using real:

GSAP
ScrollTrigger
CSS transforms
Lenis
React

47. FINAL INSTRUCTION

Prioritize motion design and composition over the number of sections.

If there is a conflict between adding more content and maintaining cinematic quality, choose cinematic quality.

Every animation should have a reason.

Every layer should have a purpose.

Every transition should feel connected.

The final experience should feel like:

"A Spider-Man movie poster came alive when I started scrolling."

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f255811f-5ae0-4d0c-9188-5db678a160f5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
