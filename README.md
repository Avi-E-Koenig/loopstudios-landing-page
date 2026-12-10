# Frontend Mentor - Loopstudios landing page solution

This is a solution to the [Loopstudios landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/loopstudios-landing-page-N88J5Onjw). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [How the CSS is organised: BEM names in a SMACSS file split](#how-the-css-is-organised-bem-names-in-a-smacss-file-split)
  - [Layout with CSS Grid](#layout-with-css-grid)
  - [Decisions the design left open](#decisions-the-design-left-open)
  - [What I learned](#what-i-learned)
  - [What tripped me up](#what-tripped-me-up)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A landing page for a VR studio: a hero with a full-screen mobile menu, an About section whose text box cuts into its image, and a gallery of eight creations that turn pale on hover. Built for Frontend Mentor's Advanced CSS techniques path, to practise Sass with a CSS methodology: BEM class names in a SMACSS file structure.

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page

### Screenshot

![The Loopstudios page at desktop width: hero, About section, creations grid and footer](./screenshot.jpg)

<img src="./screenshot-mobile.jpg" alt="The Loopstudios page on a 375px phone" width="375">

### Links

- Solution URL: [Loopstudios landing page with Sass, BEM + SMACSS and CSS Grid](https://www.frontendmentor.io/solutions/loopstudios-landing-page-with-sass-bem-smacss-and-css-grid-3liued9033)
- Repository URL: [github.com/Avi-E-Koenig/loopstudios-landing-page](https://github.com/Avi-E-Koenig/loopstudios-landing-page)
- Live Site URL: [avi-e-koenig.github.io/loopstudios-landing-page](https://avi-e-koenig.github.io/loopstudios-landing-page/)

## My process

Colours, type, spacing, the hero's dark layer and the card gradients come from the Figma file. The Figma file has a tablet frame (768px) as well as mobile (375px) and desktop (1440px), so the page has three layouts. Sections were measured against those frames: the hero box, the About text box, the creations grid and the footer sit at their designed offsets.

### Built with

- Semantic HTML5: a `<header>` with the `<h1>`, `<main>` with two labelled `<section>`s, a `<footer>`
- Sass modules (`@use`, no `@import`): variables, a breakpoint mixin and a hover-bar mixin
- CSS Grid for every two-dimensional layout, Flexbox for the rows of links
- TypeScript for the mobile menu (one small module, compiled with `tsc`)
- Stylelint (`stylelint-config-standard-scss`) and Prettier
- Alata 400 and Josefin Sans 300, self-hosted (SIL OFL, from Fontsource)
- GitHub Actions to build and deploy to GitHub Pages

### Running it locally

The compiled CSS and JS go to `build/`, which the supplied `.gitignore` ignores, so build it first:

```bash
npm ci
npm run build
npm run lint:css
npm run serve
```

### How the CSS is organised: BEM names in a SMACSS file split

BEM names the classes (`creation-card__title`, `site-footer__copyright`); SMACSS decides which file a rule lives in. `scss/main.scss` loads the categories in cascade order:

```scss
@use 'base/fonts';
@use 'base/reset';
@use 'base/base';
@use 'layout/container';
@use 'layout/main';
@use 'modules/site-header';
// …one partial per module…
@use 'modules/menu-toggle';
@use 'state/menu';
@use 'utilities/visually-hidden';
```

- **abstracts/** holds Sass-only code: the Figma tokens as variables, the `mq()` breakpoint mixin, the `heading()` type-preset mixin and the `hover-bar` mixin. It outputs no CSS of its own.
- **base/** styles bare elements only: fonts, reset, body text, links, headings and the one site-wide `:focus-visible` ring. No classes.
- **layout/** places things on the page. SMACSS marks layout classes with an `l-` prefix: `.l-container` sets the content width and gutters, so any module can sit inside it.
- **modules/** has one partial per BEM block: `hero`, `about`, `creations`, `creation-card`, `button`, `nav`, `site-footer`, `social`, and so on.
- **state/** holds the `is-` classes, which JavaScript or the page toggles: `.site-header.is-open` turns the header into the full-screen menu.
- **utilities/** is outside SMACSS's five categories: one single-purpose helper, `.u-visually-hidden`, which hides the menu button's text from sight but not from screen readers. It is a tool, not a state, so it gets its own `u-` prefix (like layout's `l-`) and loads last.

Sass variables hold values that never change at runtime (colours, spacing, breakpoints). The two values that do vary by breakpoint, the container's `--gutter` and `--max-width`, are custom properties, so `.creations` can widen the container to 1120px on desktop without a new class.

### Layout with CSS Grid

- **About, desktop:** a three-column grid, `570fr 161fr 380fr`. The image spans columns 1–2, the text box spans columns 2–3, and both sit in row 1, so they overlap in the middle column. The text box has a white background, so it cuts into the image's corner with no absolute positioning.
- **Creations:** grid areas move the "See all" button. Mobile and tablet stack `title / list / button`; desktop puts `title button` on one row and the 4×2 card grid below. The HTML order stays heading → button → list everywhere, so keyboard order doesn't change with the layout.
- **Creation cards:** each card is a one-cell grid. The image fills the card behind the title (`z-index: -1` inside the card's own stacking context, from `isolation: isolate`), and the title aligns to the bottom of the cell.
- **Footer:** one grid that is a centred column on mobile and a 2×2 layout (logo | icons, links | copyright) from tablet up.

### Decisions the design left open

- **About text colour.** The design's 50% black is #808080 on white, 3.95:1, below WCAG AA for 15px text. I used #767676 (4.54:1), which looks the same.
- **Breakpoints.** 48em follows the tablet frame. Desktop starts at 64em (1024px) rather than 1440px, because the inline nav and the four-column grid already fit there.
- **Cards are links on their titles.** Each title is a link, and its `::after` stretches over the whole card, so the whole card is clickable but a screen reader hears just "Deep earth, link". The images are decorative (`alt=""`); the About image has real alt text.
- **Card titles break with `<br />`.** Every title in the design breaks after its first word or two ("From up / above VR"). No width rule gives that for all eight titles, so the break is in the markup.
- **The mobile menu is a disclosure.** One `<button>` with `aria-expanded` and `aria-controls`. Its name stays "Menu" in both states on purpose: `aria-expanded` already tells a screen reader whether the menu is open, and the [WAI-ARIA disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) keeps the name fixed. A name that switches to "Close menu" while `aria-expanded` changes too would be heard as "Close menu, expanded", the state said twice. Its visible icon (hamburger or close) follows `aria-expanded` in CSS, so state and look can't drift apart. While it is open, the rest of the page is `inert` (Tab stays in the menu), Escape closes it and returns focus to the button, and the menu scrolls on short landscape phones.
- **Without JavaScript the nav stays visible** and wraps under the logo. A one-line inline script adds a `js` class before the first paint, so phones never see the fallback flash.
- **Focus matches hover.** The design only shows hover. Keyboard focus gets the same look (underline bar, black button, pale card) plus one focus ring in `currentcolor`, so it is white on the dark hero and footer and black on the white sections.

### What I learned

**SMACSS and BEM answer different questions.** BEM gives a class its name; SMACSS gives a rule its file. Together they meant I never had to think about where something went: a rule for `.site-header.is-open` is state, so it goes in `state/`, even though `.site-header` itself is a module.

**Grid overlap beats absolute positioning for the About section.** Putting two grid items in the same row and overlapping columns gives the cut-out effect while both stay in normal flow, so the section's height still comes from its content.

**Hover and focus share one mixin.** The underline bar under the nav, the footer links and the social icons is one `hover-bar` mixin, which draws the bar for `:hover` and `:focus-visible` together, so the two can't get out of step.

### What tripped me up

- **The card images covered their own links on mobile.** The cards are 120px tall there, but each image was taller and spilled into the cards below it, so a click on a title could land on the next card's image. Hit-testing every link at every width showed it. The image now sits absolutely in its card, behind the title.
- **rem gutters broke 200% text size.** With a 32px browser font, 1.5rem gutters and box padding doubled and left the hero title 132px of room on a 320px screen. Horizontal gutters and insets are now px; font sizes stay rem. Long uppercase words like "EXPERIENCES" can also hyphenate now.
- **A percentage width collapsed the "See all" button.** `width: min(100%, 157px)` was meant to cap it on tiny screens, but in an `auto`-sized grid column the percentage has nothing to resolve against. `width: 157px; max-width: 100%` does what I meant.
- **Safari kept the gallery too wide after a resize.** Widening the window across 1024px in WebKit left the four desktop columns at 299px each, so the page scrolled 305px sideways; a fresh load at the same width was fine. `repeat(4, 1fr)` gives each column an `auto` minimum, and WebKit kept a stale min-content size from the mobile layout. `repeat(4, minmax(0, 1fr))` removes that minimum, and the cards are now 212px at 1024px and 256px at 1440px in all three engines.

### Checks

- Every plain text colour passes WCAG AA. Text over photos was measured pixel by pixel behind the glyphs: all of it is large text (24px and up), and at the 5th-percentile background pixel the lowest ratio is 3.03:1 (white "The curiosity" on its mobile card, which uses Figma's 60% gradient); the threshold for large text is 3:1. The 15px nav links over the hero are at least 6.6:1.
- Keyboard only: Tab reaches the logo, the nav or menu button, "See all", each card and every footer link, each with its hover look plus the focus ring. The mobile menu opens with Enter, keeps Tab inside it, and closes with Escape, in Chromium, Firefox and WebKit.
- axe-core (WCAG 2.2 A/AA and best practices): no violations, with the menu closed and open.
- A sweep from 320px to 1440px in Chromium, Firefox and WebKit, with landscape phones, 200% and 400% zoom and 20px and 32px root fonts, with the menu closed and open: no sideways scroll and no covered links.
- html-validate and Stylelint: no errors.

### Continued development

- Add transitions to the hover states, behind `prefers-reduced-motion`, when the path reaches its animations article.
- Try CSS cascade layers (`@layer base, layout, modules, state`) so the SMACSS order is enforced by the browser, not just by the `@use` order.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose Sass with BEM and SMACSS, the three breakpoints and the About text colour. Claude read the values from the Figma file and drafted the markup, Sass, the menu script and this README.
- Scripted checks compared the build with the design, ran axe-core and html-validate, measured contrast over the photos, and swept screen sizes, zoom and text size in three browser engines.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
