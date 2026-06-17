# Landing Page Plan

## Current State
- **Structure**: Built with static sections: Hero (text + SVG pattern), Mission (text + gradient block), Collections (grid of text cards), Impact (stats), and Press/Testimonials.
- **Components**: Relies on `shadcn/ui` (Badge, Button, Separator).
- **Media**: Zero actual images. Uses CSS gradients and a data-URI SVG background pattern as placeholders.
- **Interactions**: Completely static except for basic CSS hover states. No scroll animations.
- **Issues**: Known horizontal scroll overflow on mobile due to the header.

## Planned Changes
### 1. Hero Section Architecture
- **Large Text Logo**: A massive SUKA text logo occupying the top portion of the screen.
- **Video Placeholder**: A large rectangular block below the logo (half-visible on load) that prompts the user to scroll.
- **Scroll Interaction**: As the user scrolls down, the massive text logo will scale down and smoothly translate into the center of the sticky Navbar.
- **Navbar Integration**: The Navbar will need to accommodate this dynamic logo entrance and remain sticky at the top of the viewport.

### 2. Execution (Basic V1)
- We will build this using a simple React `useEffect` scroll listener to dynamically update the CSS `transform` (scale and translate) of the logo based on the `window.scrollY` position. 
- Once this basic mechanic is working and feels right, we can enhance it with more complex animation libraries like GSAP or Framer Motion for the final polished version.
