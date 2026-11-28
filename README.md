<div align="center">

<a href="https://mehedy.netlify.app"><img src=".github/assets/banner.svg" alt="S.M. Mehedy Kawser — full-stack developer and deepfake-detection researcher" width="100%"/></a>

<br/>

[![Live site](https://img.shields.io/badge/Live-mehedy.netlify.app-C6FF3D?style=for-the-badge&logo=netlify&logoColor=0d1117&labelColor=0d1117)](https://mehedy.netlify.app)
[![Research](https://img.shields.io/badge/Research-LiteForensicNet-C6FF3D?style=for-the-badge&logo=vercel&logoColor=0d1117&labelColor=0d1117)](https://liteforensicnetbymehedyk.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-mehedyk-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mehedyk/)
[![CV](https://img.shields.io/badge/CV-PDF-f4f7fb?style=for-the-badge&logo=readdotcv&logoColor=0d1117&labelColor=f4f7fb&color=0d1117)](public/Mehedy_Kawser_CV.pdf)

![Tests](https://img.shields.io/badge/tests-20_passing-34d399?style=flat-square&labelColor=0d1117)
![TypeScript](https://img.shields.io/badge/strict-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white&labelColor=0d1117)
![No trackers](https://img.shields.io/badge/trackers-none-C6FF3D?style=flat-square&labelColor=0d1117)
![Last commit](https://img.shields.io/github/last-commit/mehedyk/portfolio?style=flat-square&labelColor=0d1117&color=C6FF3D)

**[Live site](https://mehedy.netlify.app)** &nbsp;·&nbsp; **[Research site](https://liteforensicnetbymehedyk.vercel.app)** &nbsp;·&nbsp; **[Run it](#run-it)**

<img src=".github/assets/stats.svg" width="100%" alt="22 projects shipped · 3 hackathons · CGPA 3.50 · thesis AUC 0.997"/>

</div>

<img src=".github/assets/divider.svg" width="100%" alt=""/>

<img src=".github/assets/title-features.svg" width="100%" alt="What makes it"/>

My personal site — a React + TypeScript single-page app with a small serverless backend. It's built to be read by people *and* by search engines, to stay honest (every number on it can be checked), and to feel alive without getting in the way.

<table>
<tr>
<td width="33%" valign="top">

**🖱️ &nbsp;A shape-shifting cursor**<br/>
One outline of 48 points that *morphs* into a new shape in every section, flashes the section's name, swells over links and ripples on click.

</td>
<td width="33%" valign="top">

**👻 &nbsp;A faceless ghost + an AI button**<br/>
The ghost is a toy: it drifts, shies away from your pointer, and flips with a *"boo!"* when poked. No eyes — on purpose. The AI chat lives behind a fixed **Ask AI** button.

</td>
<td width="33%" valign="top">

**🔬 &nbsp;Research, front and centre**<br/>
LiteForensicNet's metrics, findings and six-stage pipeline, linked straight to the research website.

</td>
</tr>
<tr>
<td valign="top">

**🎬 &nbsp;A film for a footer (and the 404)**<br/>
A full-height video scene with four moods — also the backdrop of the 404 page, which returns a real 404 status. Videos load only when needed; only the visible one plays.

</td>
<td valign="top">

**🎨 &nbsp;Five themes, two languages**<br/>
Fard, True Classic, Monolith, Nordic Light and a terminal you can actually type in. English and বাংলা.

</td>
<td valign="top">

**🔎 &nbsp;Built to be found**<br/>
Crawler-readable HTML, a `Person` + `Thesis` JSON-LD graph, profile Open Graph tags, `rel="me"`, sitemap.

</td>
</tr>
</table>

<img src=".github/assets/title-cursor.svg" width="100%" alt="The cursor"/>

<table>
<tr>
<td width="55%"><img src=".github/assets/cursor.svg" width="100%" alt="The cursor morphing between shapes"/></td>
<td width="45%">

| Section | Shape |
|:--|:--|
| Hero | square |
| About | living blob |
| Journey | diamond |
| Skills | spinning hexagon |
| Projects | wide frame |
| Research | eight-point star |
| Services | cross |
| Contact | pill — *"say hi"* |
| Footer | inverting orb |
| Text fields | I-beam |

</td>
</tr>
</table>

Every shape is sampled along the same 48 angles, so moving between sections is a true point-by-point morph, not a cross-fade. One `requestAnimationFrame` loop, zero React re-renders per frame, off on touch screens and for reduced motion → [`SmartCursor.tsx`](src/components/SmartCursor.tsx)

<img src=".github/assets/title-ghost.svg" width="100%" alt="The ghost"/>

<table>
<tr>
<td width="55%"><img src=".github/assets/ghost.svg" width="100%" alt="The ghost floating"/></td>
<td width="45%">

- Drifts around the lower-right corner and leans into its own motion
- Gets shy when the pointer comes close; poke it and it flips, says *"boo!"* and zips away
- Parks beside the chat while you talk — it never leaves
- The chat itself sits behind a fixed **Ask AI** button: Groq via a Netlify Function (`gpt-oss-120b` with fallbacks), with a built-in knowledge base if the API is down

→ [`Ghost.tsx`](src/components/Ghost.tsx) · [`ChatAssistant.tsx`](src/components/ChatAssistant.tsx)

</td>
</tr>
</table>

<img src=".github/assets/divider.svg" width="100%" alt=""/>

<img src=".github/assets/title-research.svg" width="100%" alt="Research"/>

<a href="https://liteforensicnetbymehedyk.vercel.app"><img src=".github/assets/research.svg" width="100%" alt="LiteForensicNet results"/></a>

> **A Lightweight CNN with Forensic Cue Features for Deepfake Detection** — supervised by Afsana Begum, Daffodil International University.
>
> It began as a search for a small detector and became an audit. Fake clips first carried twice the bitrate of real ones, so a one-number classifier already scored 0.97 AUC; after re-encoding both classes it fell to 0.512. A colour network then memorised rooms. Four forensic cues — error level analysis, an SRM noise residual, a blending boundary and block-DCT energy — with no RGB held at **0.997 mean AUC** on unseen scenes with **50.7K parameters**.

<div align="center">

[![Research website](https://img.shields.io/badge/🌐_Research_website-liteforensicnetbymehedyk.vercel.app-C6FF3D?style=for-the-badge&labelColor=0d1117)](https://liteforensicnetbymehedyk.vercel.app)

</div>

<img src=".github/assets/divider.svg" width="100%" alt=""/>

<img src=".github/assets/title-stack.svg" width="100%" alt="Built with"/>

<img src=".github/assets/stack.svg" width="100%" alt="React, TypeScript, Vite, Tailwind, Framer Motion, Node.js, Netlify Functions, MongoDB, Clerk, Groq, Vitest, ESLint, Fontsource"/>

```mermaid
flowchart LR
    V([Visitor]) --> SPA["React SPA<br/>Vite · Tailwind · Framer Motion"]
    SPA -->|GET posts / testimonials| C[content function]
    SPA -->|POST contact form| K[contact function]
    SPA -->|POST chat| H[chat function]
    A([Admin]) --> AD["Admin panel<br/>Clerk sign-in"] --> C & K
    C & K --> DB[(MongoDB Atlas)]
    H --> G{{Groq API<br/>gpt-oss-120b → fallbacks}}
    subgraph Netlify
      SPA
      C
      K
      H
    end
```

Type: **Bricolage Grotesque** (headings), **Fraunces** (serif accents), **Geist** (body), **JetBrains Mono** (code bits) — all self-hosted, so no third-party font requests.

<img src=".github/assets/title-security.svg" width="100%" alt="Security"/>

| Layer | What it does |
|:--|:--|
| 🧱 **Headers** | Strict CSP (no inline scripts), HSTS, `X-Frame-Options: DENY`, `nosniff`, tight `Permissions-Policy` — [`netlify.toml`](netlify.toml) |
| ⚙️ **Functions** | Origin allow-list, body-size caps, input cleaning, per-IP rate limits, generic errors |
| 🔑 **Admin** | Clerk session verified server-side against an allow-list of user IDs; the panel is `noindex` and not linked anywhere |
| 🙈 **Client guard** | Right-click, DevTools / view-source / save shortcuts and image dragging off; the page blurs while docked DevTools are open — [`guard.ts`](src/lib/guard.ts) |
| 📦 **Build** | No production source maps; secrets live only in the hosting provider's environment, never in the repo |

> The client guard deters casual copying; it isn't a lock. The real protection is the server-side rows above.

<img src=".github/assets/divider.svg" width="100%" alt=""/>

<a id="run-it"></a>
<img src=".github/assets/title-run.svg" width="100%" alt="Run it"/>

<img src=".github/assets/terminal.svg" width="60%" alt="Terminal: clone, install, test, run"/>

```bash
git clone https://github.com/mehedyk/portfolio.git && cd portfolio
npm ci
cp .env.example .env     # add your own keys
npm run dev              # frontend → http://localhost:5173
npx netlify dev          # frontend + functions → http://localhost:8888
```

| Script | |
|:--|:--|
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check, then production build into `dist/` |
| `npm test` | Vitest — components and serverless functions |
| `npm run typecheck` · `npm run lint` | Types · ESLint |

<img src=".github/assets/title-structure.svg" width="100%" alt="Structure"/>

```text
src/
├─ components/
│  ├─ sections/          Hero · About · Timeline · Skills · Projects · Research · Services · Blog · Testimonials · Contact
│  ├─ SmartCursor.tsx    the morphing cursor
│  ├─ Ghost.tsx          the faceless ghost
│  ├─ ChatAssistant.tsx  the chat it opens
│  ├─ Logo.tsx           animated MK hexagon
│  ├─ Footer.tsx         film footer
│  ├─ FilmScene.tsx      the video scenes shared by the footer and the 404 page
│  └─ CliTheme.tsx       the terminal theme
├─ data/                 profile · projects · research — single sources of truth
├─ config/site.ts        name, links, e-mail, CV path
├─ lib/guard.ts          client-side copy guard
└─ i18n/                 English + Bangla
netlify/functions/       content · contact · chat (+ tests)
public/                  favicons, CV, images, sitemap, robots
.github/assets/          every animated SVG in this README, hand-made
```

<div align="center">

<img src=".github/assets/divider.svg" width="100%" alt=""/>

**S.M. Mehedy Kawser** — B.Sc. Software Engineering, Daffodil International University (Dec 2026)

[mehedy.netlify.app](https://mehedy.netlify.app) · [GitHub](https://github.com/mehedyk) · [LinkedIn](https://www.linkedin.com/in/mehedyk/) · [Codeforces](https://codeforces.com/profile/mehedyk)

<img src=".github/assets/footer.svg" width="100%" alt=""/>

</div>
