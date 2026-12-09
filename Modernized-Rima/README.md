# RIMA-System North America | Multi-page redesign concept

Responsive static website concept with shared visual styling and separate pages for product discovery, after-sales support, company information and contact.

## Run locally

Open `index.html`, or run `python -m http.server 8000` from this directory and visit http://localhost:8000.

## Site map

- `/` Homepage
- `/products/` Product overview
- `/products/complete-systems/` Complete systems
- `/products/conveying/` Conveying systems
- `/products/trimming/` Rotary trimmers
- `/products/stacking-palletizing/` Stacking and palletizing
- `/products/digital-collators/` Digital collators
- `/parts-service/` Spare parts and service
- `/about/` Company overview and team directory
- `/contact/` Enquiry form and direct contacts

## Implementation

- Static HTML pages, shared CSS and vanilla JavaScript. No build step or package installation required.
- Shared navigation and footer are repeated in page markup to keep the site deployable on basic static hosting.
- The contact form uses a `mailto:` handoff. It does not submit to a server or store visitor information.
- The logo and team portraits load from image URLs currently published on rima-system-na.com. Internet access is required. Confirm permission and use approved local assets before publication.
- Equipment illustrations are conceptual CSS/SVG visuals, not photographs or representations of specific models.

## Before public launch

1. Verify all company claims, product descriptions, product availability, regional coverage and partnership language with the company.
2. Confirm staff titles, direct contact information and permission to publish portraits.
3. Replace conceptual illustrations with approved product photography and add verified specifications, manuals and brochures where available.
4. Confirm enquiry routing and replace the `mailto:` form with an approved CRM/backend workflow if needed.
5. Add privacy, accessibility, analytics and SEO details appropriate to the actual business.

This is an independent, unsolicited concept and is not affiliated with or endorsed by RIMA-System or GammerlerTech.
