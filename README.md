# KING NARMAR SOFTWARE SOLUTIONS Website

A 3D interactive portfolio website for **KING NARMAR SOFTWARE SOLUTIONS**.

The goal is to build a premium, interactive website that presents software services, real projects, automation tools, and future 3D experiences under the theme:

> The Kingdom of Code

## Live Website

Production website: <https://kingnarmar.com>

## Tech Stack

- Vite
- React
- TypeScript
- CSS
- Three.js / React Three Fiber

## Current Status

The first MVP is deployed on Cloudflare Pages and connected to the custom domain.

Completed MVP sections:

- Hero section with temporary 3D pyramid
- Services section
- Projects section
- Contact section with real links
- Custom domain and SSL enabled
- Dedicated M.I.N.A System product landing page
- H.O.R.U.S System product landing page with English and Arabic content
- Mina System privacy and account deletion pages
- Mina System auth confirmation and reset password pages
- H.O.R.U.S System auth confirmation and reset password pages
- H.O.R.U.S System company invitation landing page
- H.O.R.U.S System privacy, terms, and support pages

## Product Pages

M.I.N.A System routes:

- `/mina-system`
- `/mina-system/privacy-policy`
- `/mina-system/account-deletion`

The product page displays the current platform availability accurately. Microsoft Store, Google Play, and Apple App Store buttons remain disabled until an official public listing URL is available.

H.O.R.U.S System product route:

- `/horus-system` — product overview, actual redacted Windows screenshots, illustrative multi-device artwork, download status and legal/support links.

Store status and URL are maintained together in `src/features/horus-product/presentation/horusProductContent.ts`. Windows publishing and Android closed testing are distinct from public availability. The official Microsoft Store listing link is enabled (publishing status is not a claim of public availability). The Google Play button remains disabled with Coming soon until public release. The page is informational, not a browser version of the native app. The public screenshot copies are derived from demo Windows captures in the H.O.R.U.S application repository, cropped and permanently redacted; do not publish the original files with personal information. Tablet/phone device artwork is illustrative, not a native screenshot.

## Auth Link Pages

Mina System routes:

- `/confirm-email`
- `/reset-password`

H.O.R.U.S System routes:

- `/horus/confirm`
- `/horus/confirm-email`
- `/horus/auth/confirmed`
- `/horus/reset-password`
- `/horus/invitation?token=...`
- `/horus/privacy-policy`
- `/horus/terms`
- `/horus/support`

Legacy H.O.R.U.S token-hash confirmation and password recovery links require an explicit button activation before contacting Auth to verify a one-time token. Passive link visits do not consume the token. The token is removed from the URL immediately before verification; repeated button activation shares a single request. Expired/used links never imply confirmed success. This reduces email scanner prefetch risk; it is not proof against scanners that simulate user actions. Production signup now uses Supabase's standard ConfirmationURL (H.O.R.U.S PR #405), which redirects to the presentation-only result page at `/horus/auth/confirmed`. This route never treats a URL or code as proof of verification, never exchanges a code or creates a session, and discards the query and fragment at bootstrap. Sign in to the native app to establish the actual account status. Password recovery and legacy confirmation handlers retain explicit activation.

The H.O.R.U.S invitation page is a presentation-only handoff page. It reads the invitation token from the URL, allows the invited user to copy it, and instructs the user to review and explicitly accept the invitation inside the official H.O.R.U.S application. It does not perform invitation acceptance or authorization itself.

## Environment Variables

Mina System Supabase auth pages use:

```bash
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

H.O.R.U.S System Supabase auth pages use:

```bash
VITE_HORUS_SUPABASE_URL=
VITE_HORUS_SUPABASE_ANON_KEY=
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```
