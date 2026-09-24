# Cinematic motion enhancement

## Scope
- Preserve the existing palette, typography, content, navigation, layout, and component structure.
- Add motion only where it reinforces the documentary journey.

## Implementation
1. Add a lightweight reusable reveal system using IntersectionObserver, with directional and stagger options.
2. Add staged hero entrances, restrained CTA feedback, a slow ambient image drift, and scroll-linked depth on larger screens.
3. Enhance chapter rows with image overlays, subtle image scaling, and coordinated number/title movement.
4. Animate the timeline rail and milestones progressively as they enter the viewport.
5. Give the closing section a slower cinematic reveal and subtle background depth.
6. Add short section-navigation transitions and refined link, marker, and scroll-indicator feedback.
7. Disable or simplify all nonessential movement under reduced-motion and on smaller devices.

## Validation
- Check desktop and mobile rendering, navigation, overflow, layout stability, console errors, and reduced-motion behavior.
- Confirm animations rely primarily on opacity and transforms and do not block interaction.
