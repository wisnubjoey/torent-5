## Why
- The project lacks a marketing-focused landing experience and currently defaults to the application shell.
- Stakeholders asked for a dark, visually engaging landing page to introduce the product and drive sign-ups.

## What Changes
- Add a black-themed landing page surfaced at the public home route with hero, feature highlights, and primary call-to-action.
- Introduce any supporting React components, assets, and Tailwind configuration necessary to deliver the layout.
- Ensure authenticated navigation paths remain unaffected while unauthenticated visitors see the new landing experience.

## Impact
- Frontend-only change; no database or API updates required.
- Requires updating public routing to point `/` at the new landing page.
- Minimal risk to existing authenticated flows; verify the dashboard entry point is still accessible for signed-in users.
