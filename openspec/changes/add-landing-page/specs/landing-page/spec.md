## ADDED Requirements
### Requirement: Marketing Landing Page Experience
Unauthenticated visitors MUST see a black-themed marketing landing page at the root path.

#### Scenario: Visitor sees hero section
- **WHEN** an unauthenticated visitor navigates to `/`
- **THEN** the response renders a dark-themed layout with a prominent hero headline, supporting copy, and primary CTA.

#### Scenario: Visitor views feature highlights
- **GIVEN** an unauthenticated visitor is on the landing page
- **THEN** the page displays at least three feature highlight blocks with icons or visuals against the dark background.

#### Scenario: Visitor sees footer navigation
- **WHEN** the landing page renders
- **THEN** a footer with secondary navigation links and contact/support information is present.

#### Scenario: Authenticated visitors bypass landing page
- **WHEN** an authenticated user navigates to `/`
- **THEN** they are redirected to the existing authenticated dashboard route.
