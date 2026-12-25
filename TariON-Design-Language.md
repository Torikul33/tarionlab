# TariON Corporate Motion 1.0

Design language and reusable website brief | TariON Lab | 25 December 2026

## 1. Design direction

Use corporate minimalism with purposeful motion. Combine generous whitespace and clear navigation inspired by Apple, structured enterprise information inspired by Microsoft, and approachable storytelling inspired by Meta. Create original artwork and copy for each brand.

## 2. Color tokens

| Token | Hex | Use |
| --- | --- | --- |
| Midnight navy | #101C31 | Headings and primary controls |
| Deep ocean | #040921 | Hero backgrounds |
| Corporate blue | #124EB1 | Links and active states |
| Electric blue | #2563EB | Interactive accents |
| Ice blue | #95EAFF | Highlights and lighting |
| Soft blue | #DCEEFF | Subtle gradients |
| Corporate gray | #F3F5F7 | Header and footer |
| Slate gray | #475467 | Body text |
| Silver | #E1E5EA | Dividers |
| White | #FFFFFF | Content surfaces |

Keep neutral surfaces dominant. Use blue to draw attention to actions and selected states.

## 3. Typography

Use Plus Jakarta Sans with Arial and sans-serif fallbacks. Set body line height to 1.6 and heading line height to 1.04-1.2. Tighten large headlines while keeping body text comfortably spaced.

| Element | Size in px | Weight |
| --- | --- | --- |
| Desktop hero | 64-82 | 800 |
| Page headline | 48-60 | 800 |
| Section heading | 32-42 | 700-800 |
| Product title | 28-36 | 700 |
| Body | 16-18 | 500 |
| Navigation | 15 | 650 |
| Primary dropdown links | 21-25 | 700 |
| Labels | 12-13 | 700 |
| Footer links | 13 | 500 |

## 4. Layout

Center content at a maximum width of 1220px. Use full-width backgrounds, an 8px spacing scale and 64-104px of vertical section spacing on desktop. Pair text and artwork in two columns. Stack them on mobile with 16px side margins. Use quiet borders and restrained shadows.

## 5. Header and navigation

Place the logo on the left, navigation in the center and circular search and navy Contact controls on the right. Use a light gray surface with a fine divider. Open a full-width menu on hover, tap or keyboard activation. Group large primary links, related links and quick links in three columns. Blur the content beneath the menu. Support Escape, outside click and visible keyboard focus.

## 6. Hero

Set a short white headline over a dark navy gradient. Emphasize a few words in ice blue. Pair a concise benefit statement with a primary action and secondary text link. Use an original 3D ribbon with blue and cyan lighting. Fade the glow before the artwork edges. Allow 360-degree drag rotation, arrow keys, double-click or Home to reset, and play/pause.

## 7. Motion

| Interaction | Duration |
| --- | --- |
| Button hover and navigation underline | 200ms |
| Dropdown opening | 300ms |
| Content reveal | 380ms |
| Hero entrance | 650ms |
| Ambient side waves | 16-19s |

Preferred easing is cubic-bezier(0.2, 0.72, 0.18, 1). Keep movement slow and controlled. Respect reduced-motion preferences and preserve manual interaction. Keep side waves outside the reading area.

## 8. Product colors and previews

| Product | Accent | Hex |
| --- | --- | --- |
| Core | Royal blue | #2563EB |
| Synapse | Violet | #8B5CF6 |
| Life | Teal | #14B8A6 |
| Nexus | Cyan | #0891B2 |
| Pulse | Amber | #F59E0B |
| Flow | Sky blue | #3B82F6 |
| Aura | Rose | #D977A5 |

Use product accents in icons, selected controls, sample interfaces and soft lighting. Keep body copy dark. Pair each product with a realistic three-step example, intended audience, planned capabilities and common questions. Label concept previews and sample data clearly.

## 9. Writing

Lead with what someone can accomplish. Explain one idea per section. Use real tasks and specific actions. Distinguish available features from plans. Avoid jargon and unsupported promises.

- Tools for work and life.
- Turn meeting notes into next steps.
- Track every order from quote to delivery.

## 10. Footer

Use full-width light gray with compact navigation columns for Products, Solutions, Resources and Company. Separate the legal row with a fine rule. Include Privacy, Terms of use, a dynamic copyright year and a navy Back to top button.

## Reusable master prompt

Copy the following brief and replace the bracketed fields.

```text
Create a premium responsive corporate website for [brand] serving [audience].
The main visitor action is [action]. The products or services are [list].
Follow TariON Corporate Motion 1.0. Use original artwork and writing.

Combine Apple's restrained typography and navigation, Microsoft's enterprise
information structure and Meta's approachable storytelling.

Use Plus Jakarta Sans, midnight navy #101C31, deep ocean #040921,
corporate blue #124EB1, electric blue #2563EB, ice blue #95EAFF,
corporate gray #F3F5F7 and white. Center content within 1220px.
Use generous whitespace, responsive grids and full-width backgrounds.

Create a light gray header with centered navigation, search and a dark navy
contact button. Use full-width three-column menus with prominent primary
links, smaller supporting links, a smooth curtain reveal and background blur.

Build a dark navy hero with bold white text and selective blue accents.
Include an original interactive 3D ribbon with soft lighting, feathered
edges, slow ambient motion and 360-degree pointer rotation.

Use restrained hover effects, short reveals and flowing side ribbons.
Give each product an accent color, a realistic preview, a practical use
case and a guided walkthrough. Clearly identify concepts and sample data.
Write concise benefit-led copy that a general audience can understand.

Finish with a light gray corporate footer, grouped navigation, legal links,
dynamic copyright and a Back to top button. Support mobile, touch,
keyboard navigation, visible focus, reduced motion and fast loading.
Avoid excessive glass effects, heavy shadows and unnecessary animation.
```
