# Codex Academy Website Proposal (Supabase Mini-Site)

## Product Brief (Who / What / Why)

This project is a proposal prototype for a redesigned Codex Academy website. 
It demonstrates how a new site could present programs and services more clearly, 
capture inquiries from prospective students and employers, and allow staff to manage 
content through Supabase without technical knowledge.

## Links
- Live Site: https://codex-proposal-site.netlify.app/
- Repo: https://github.com/jjdavis-dev/codex-proposal-site.git

## Features (Checklist)
- Responsive layout with Bootstrap (mobile-first)
- 3 pages + navigation menu (Home / Services / Contact)
- Supabase API requests:
  - GET services from `services` table
  - POST contact requests into `contact_requests` table
- Friendly success message on form submission
- Data transformation:
  - `.map()` to render service cards
  - `.filter()` for category filtering + summary counts
- Safe DOM updates using `textContent` and DOM element creation
- Images loaded from Supabase Storage via public URLs
- Image management using Supabase Storage bucket

## Architecture Overview
**Files**
- `index.html` — home/brief overview + call-to-action
- `services.html` — fetches and renders services from Supabase
- `contact.html` — lead form that inserts into Supabase
- `js/config.js` — Supabase URL + anon key + common headers
- `js/services.js` — service fetch + transform + render + filter
- `js/contact.js` — form submit + insert + success message
- `css/styles.css` — small styling enhancements
- `assets/*` - image files used for logo and favicon

**Data Flow**
1. User opens `services.html`
2. Browser sends GET request to Supabase REST endpoint for `services`
3. JS transforms data and renders cards safely to the page
4. User submits `contact.html` form
5. Browser sends POST request to Supabase REST endpoint for `contact_requests` 
   to capture enrollment or partnership inquiries.
6. UI shows success or friendly error message

## Supabase & Security Notes

This project uses the Supabase **anon (public) key** in the browser, which is safe by design.  
Security is enforced using **Row Level Security (RLS)** policies:

- Public users may `SELECT` from the `services` table  
- Public users may `INSERT` into the `contact_requests` table  
- No `UPDATE` or `DELETE` access is exposed  
- No service-role or secret keys are used

A `.gitignore` file prevents any `.env` or credential files from being committed.  
All sensitive permissions are controlled inside Supabase through RLS, not the frontend.


