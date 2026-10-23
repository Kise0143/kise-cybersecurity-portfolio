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

### Transparent threat network

`src/components/NeuralThreatNetwork.tsx` is a reusable React Three Fiber background:

```tsx
<NeuralThreatNetwork nodeCount={180} rotationSpeed={0.035} opacity={0.5} className="my-network" />
```

Give its parent a position and explicit height, or use the portfolio's fixed viewport
class. The component is absolutely positioned by default. Its keyboard explorer is
portaled to the document body to remain accessible above foreground content. Tab to
“Explore threat network”, then use the native select to inspect any node. Hover/tap
selects nodes; tap empty space or press Escape to clear. Selection holds the network
still for inspection. The canvas never captures pointer events or prevents defaults.

- **Colors and data:** edit `THREAT_COLORS` and the catalog in `threatNetworkData.ts`.
  The default is 20 requested hubs and 160 named related concepts. Categories can
  overlap; connections indicate association, not a formal exclusive taxonomy.
  Counts above 180 reuse concepts as explicitly numbered examples (maximum 1,000).
- **Count:** `nodeCount` defaults to 180; seeded positions stay stable across renders.
- **Speed:** `rotationSpeed` is radians/second; reduced motion stops all animation
  and pointer parallax. Zero stops continuous Y rotation, leaving gentle sway.
- **Opacity:** `opacity` controls only the visualization, from 0 to 1.
- **Size:** set width/height/inset on `className` or its positioned parent. The cloud
  fits the canvas aspect ratio. `.portfolio-threat-background` fills the viewport.
- **Transparency:** WebGL alpha is enabled, clear alpha is zero, and scene background
  is null. No component background or gradient is added. Original site backgrounds
  and section surfaces are retained.
- **Performance:** instanced spheres, batched lines, capped DPR (1 on small/coarse
  pointer screens, 1.5 otherwise), and 8 mobile / 28 desktop pulses. R3F owns renderer,
  frame subscription, and declarative geometry/material disposal; DOM listeners are
  removed on unmount. Context loss/render failure switches to transparent SVG.

`npm run typecheck` and `npm run build` validate the project. There is currently no
lint script/configuration in this repository.
