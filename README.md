# r2pde-ai — Pilot Driven Engineering

<p align="center">
  <img src="public/logo.png" alt="r2pde-ai logo" width="180"/>
</p>

<p align="center">
  <strong>Bridge the gap between architectural intent and AI-generated code.</strong><br/>
  A CLI framework that structures your project context so GitHub Copilot generates production-ready code aligned with your architecture.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/r2pde-ai"><img src="https://img.shields.io/npm/v/r2pde-ai?color=00F5FF&labelColor=0D1117&style=flat-square" alt="npm version"/></a>
  <a href="https://www.npmjs.com/package/r2pde-ai"><img src="https://img.shields.io/npm/dm/r2pde-ai?color=00F5FF&labelColor=0D1117&style=flat-square" alt="npm downloads"/></a>
  <a href="https://github.com/rodneyrinaldi/r2pde-ai/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-00F5FF?labelColor=0D1117&style=flat-square" alt="MIT License"/></a>
  <a href="https://github.com/rodneyrinaldi/r2pde-ai/issues"><img src="https://img.shields.io/github/issues/rodneyrinaldi/r2pde-ai?color=00F5FF&labelColor=0D1117&style=flat-square" alt="issues"/></a>
</p>

---

## What is r2pde-ai?

**r2pde-ai** is a CLI framework built for solo developers and small teams who use GitHub Copilot and AI tools inside VS Code.

It solves a fundamental problem: **AI code generators don't know your architecture**. They produce generic code that may work in isolation but breaks your patterns, ignores your contracts, and drifts from your design decisions.

r2pde-ai fixes this by generating **structured, context-rich prompts** that feed Copilot exactly what it needs to produce code that fits your project — not just any project.

---

## How it works

```
Define → Generate → Build
```

1. **Define** — Create manifestos, contracts, and requirements via CLI
2. **Generate** — CLI generates optimized prompts for GitHub Copilot
3. **Build** — Copilot delivers production-ready code aligned with your architecture

---

## Installation

```bash
npm install -g r2pde-ai
```

Requires Node.js 18+.

---

## Quick Start

```bash
mkdir my-project && cd my-project
git init
r2pde-ai init
r2pde-ai doctor
r2pde-ai manifesto:create
r2pde-ai wave:prompt
```

---

## CLI Commands

| Command | Description |
|---|---|
| `r2pde-ai init` | Initialize r2pde-ai in the current project |
| `r2pde-ai doctor` | Validate project structure and configuration |
| `r2pde-ai manifesto:create` | Create the project manifesto (vision, stack, principles) |
| `r2pde-ai contract:create` | Define API contracts and data schemas |
| `r2pde-ai requirement:create` | Add functional requirements to a wave |
| `r2pde-ai score` | Run quality score check (traffic light system) |
| `r2pde-ai wave:prompt` | Generate optimized prompt for the current implementation wave |

---

## Two Modes

### ⌨️ Offline Mode
No AI API required. The CLI generates structured prompts you copy/paste directly into GitHub Copilot Chat.

Best for: developers who want full control and no external dependencies.

### ⚡ API Mode
Connect any AI API (OpenAI, Anthropic, Gemini, etc.). The CLI sends your project context to the AI, which generates an optimized prompt — you then paste it into Copilot.

Best for: teams who want automated, consistent prompt generation.

---

## Quality Score

r2pde-ai includes a built-in quality scoring system that evaluates your project's consistency before each wave:

| Score | Status | Action |
|---|---|---|
| 🟢 Green | Consistent | Proceed |
| 🟡 Yellow | Gaps detected | Proceed with awareness |
| 🔴 Red | Critical issues | Resolve before proceeding |

Run anytime with:

```bash
r2pde-ai score
```

---

## Implementation Waves

r2pde-ai organizes development into sequential waves, each producing a focused prompt for Copilot:

| # | Wave | Focus |
|---|---|---|
| 01 | Framework | Project setup, tooling, CI/CD |
| 02 | Architecture | Folder structure, patterns, DI |
| 03 | Core | Business logic, domain models |
| 04 | Authentication | Auth flows, guards, tokens |
| 05 | Users | User management, roles, profiles |
| 06 | UI/UX | Components, layouts, design system |
| 07 | Tests | Unit, integration, e2e coverage |
| 08 | Documentation | Docs, API reference, changelogs |

---

## Works with GitHub Copilot

r2pde-ai is designed as a **Copilot companion**, not a replacement. It structures the context so Copilot does its best work.

- No Copilot subscription required to use r2pde-ai in Offline Mode
- Compatible with GitHub Copilot, Copilot Chat, and any AI assistant that accepts text prompts
- No vendor lock-in — your manifesto and contracts are plain markdown files

---

## Project Structure

After `r2pde-ai init`, your project gains:

```
.r2pde/
├── manifesto.md        # Project vision, stack, architecture principles
├── contracts/          # API contracts and data schemas
├── requirements/       # Functional requirements per wave
├── waves/              # Wave definitions and prompt history
└── score.json          # Latest quality score report
```

---

## Landing Page

[r2pde-ai.rrs.net.br](https://r2pde-ai.rrs.net.br)

---

## Contributing

Issues and PRs are welcome.

```bash
git clone https://github.com/rodneyrinaldi/r2pde-ai
cd r2pde-ai
npm install
```

---

## License

MIT © 2026 r2pde-ai contributors
```