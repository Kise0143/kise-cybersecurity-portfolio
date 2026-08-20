# Kise — Cybersecurity Portfolio

A dark, SOC-inspired portfolio for an emerging blue-team cybersecurity analyst. The interface stays familiar to recruiters and clients while using restrained monitoring, signal, and investigation details.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Personalize before publishing

Update the identity and contact fields in `src/profile.ts`:

- Name and professional title
- Email address
- Availability message
- Credential name
- Learning platform

The active portrait is `public/kise-avatar.png`. Replace it while keeping the same filename, or update its path in `src/App.tsx`.

The GitHub and LinkedIn icons in the footer are intentionally routed to the contact section until real profile URLs are added. Update their `href` values in `src/App.tsx` before launch.

## Adding your first case study

The investigation queue lives in `src/profile.ts`. Replace a planned entry with a completed lab only after you have evidence you can safely publish. A strong case study should include:

1. Scenario and objective
2. Available evidence
3. Investigation process
4. Findings and confidence level
5. Recommended response
6. Lessons learned

Never publish Hack The Box flags, restricted walkthrough material, credentials, personal data, or client-sensitive information.

## Image assets

The active avatar was supplied by Kise. The earlier generated analyst portrait remains in `public/kise-analyst-avatar.png` as an unused alternative.
