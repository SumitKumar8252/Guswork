# GushWork: Specified Section Notes

This README explains only the two specified sections in this page:

1. **Advanced HDPE Pipe Manufacturing Process** (`6th section`)
2. **Trusted Performance. Proven Results** (`7th section`)

---

## 1) Advanced HDPE Pipe Manufacturing Process

### Where it is
- HTML: `index.html` (`<section class="process">`)
- CSS: `styles.css` (rules starting with `.process`, `.process-tabs`, `.process-panel`)
- JS: `script.js` (`initProcessTabs()`)

### How it works
- The top row uses `.process-tab` buttons.
- Each tab points to one panel via `data-process-target`.
- Content panels are `.process-panel` blocks.
- Only one panel is visible at a time:
  - JS adds `.is-active` to the selected panel.
  - JS sets `hidden` on all non-selected panels.
  - CSS ensures hidden panels are not displayed.

### Quick customization
- Change tab labels: edit button text in `index.html`.
- Change panel heading/text/bullets: edit each `.process-panel__copy`.
- Change selected tab colors and pill style: edit `.process-tab` and `.process-tab.is-active` in `styles.css`.

---

## 2) Trusted Performance. Proven Results (Testimonials)

### Where it is
- HTML: `index.html` (`<section class="testimonials">`)
- CSS: `styles.css` (`.testimonials__viewport`, `.testimonials__track`, `.testimonial-card`)
- JS: `script.js` (`initTestimonialsMotion()`)

### How it works
- Cards are placed inside `.testimonials__track`.
- JavaScript clones cards to create a seamless loop.
- The track moves horizontally using `requestAnimationFrame`.
- Motion pauses on:
  - mouse hover
  - keyboard focus inside the section
  - hidden browser tab
- Motion is disabled for:
  - smaller screens
  - users with `prefers-reduced-motion: reduce`

### Quick customization
- Change movement speed: update `speedPx` in `initTestimonialsMotion()`.
- Change when auto-motion starts/stops by screen size: update `desktopMinWidth`.
- Edit card content directly in testimonial card blocks in `index.html`.

---

## Summary

If you need to maintain only the specified sections:
- **Structure** is in `index.html`
- **Look/spacing** is in `styles.css`
- **Interaction/movement** is in `script.js`
