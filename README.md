# <Finance Flow>

Modern banking dashboard that simulates an end-to-end retail account experience—open an account, manage balances, request or repay loans, and review activity in a responsive UI. The codebase no longer depends on Lovable services; all branding now routes through the neutral `<Finance Flow>` placeholder for portability.

---

## Highlights
- **Full account lifecycle** – open/close accounts, deposit/withdraw funds, and manage a single active loan with guardrails to prevent double borrowing.
- **Real-time summaries** – balance tiles, contextual loan cards, and transaction history update instantly via a reducer-driven state machine.
- **Component-driven UI** – shadcn/ui primitives, Radix under the hood, and Tailwind utility layers for consistent spacing, color, and motion.
- **Responsive + accessible** – layout scales from mobile to desktop (`lg:grid-cols-3` split), keyboard-friendly controls, and reduced-motion friendly transitions.
- **Type-safe hooks** – React + TypeScript + custom hooks (`use-mobile`, `use-toast`) keep business logic predictable.

---

## Tech Stack
- Build tool: **Vite** (React + SWC)
- Language: **TypeScript**
- UI: **Tailwind CSS**, **shadcn/ui**, **Radix primitives**
- Icons & charts: **lucide-react**, `recharts`
- State: React hooks + reducer (no external store)
- Tooling: ESLint (flat config), PostCSS, `tailwindcss-animate`

---

## Project Structure
```
src/
├─ pages/            # Top-level routes (landing + 404)
├─ components/       # Feature modules (BalanceCard, ActionButtons, etc.)
│  └─ ui/            # shadcn-generated primitives
├─ hooks/            # Reusable hooks (responsive helpers, toast)
├─ lib/utils.ts      # Classname helpers and shared utilities
├─ App.tsx           # Router + layout shell
└─ main.tsx          # Vite entry point
```

---

## Getting Started
### Prerequisites
- Node.js ≥ 18 and npm ≥ 9 (use [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) for easier version management)

### Installation
```sh
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
npm install
```

### Local Development
```sh
npm run dev
```
Visit the printed URL (defaults to `http://localhost:5173`) to interact with the dashboard.

### Quality Checks
```sh
npm run lint      # ESLint (flat config)
npm run build     # Production Vite build
```

> **Heads-up:** If you’re working in a sandboxed environment, you may need elevated permissions (`required_permissions: ['all']`) to install dependencies because npm touches global sigstore bundles.

---

## Working Inside <Finance Flow>
- Open the hosted `<Finance Flow>` workspace for AI-assisted updates; any changes committed there sync back to this repo.
- When editing locally, push your branch and refresh the `<Finance Flow>` workspace to pull the latest code.

---

## Deployment
1. Run `npm run build` to generate the optimized `dist/` bundle.
2. Deploy `dist/` to your preferred static host (Vercel, Netlify, Cloudflare Pages, etc.).
3. Inside `<Finance Flow>`, go to **Project → Share** to trigger its managed publish flow if you need in-app hosting.

---

## Custom Domains
Within `<Finance Flow>`: **Project → Settings → Domains → Connect Domain**. Follow the DNS instructions shown in the modal (CNAME/ALIAS records) and re-publish once verification passes.

---

## Troubleshooting
- **`vite: command not found`** – install dependencies (`npm install`) before running scripts.
- **Permissions (`EPERM`) during npm install** – if nvm/npm tries to access global sigstore files outside the workspace, rerun the command with elevated permissions or install dependencies on your host machine.
- **Design tokens not applying** – ensure `src/index.css` imports Tailwind base/components/utilities and that `tailwind.config.ts` includes `./src/**/*.{ts,tsx}` in `content`.

---

Need additional info (API integration, data persistence, or alternative branding)? Open an issue or update this README accordingly. All new brand references should continue using the `<Finance Flow>` placeholder.
