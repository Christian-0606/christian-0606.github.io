# CLAUDE.md

**Read `SPEC.md` before writing or changing any code. It is the source of truth for this project.**

## Working rules
- Follow the phase order in `SPEC.md` §9. Finish and commit one task at a time, and tick its checkbox in SPEC.md.
- If a request conflicts with SPEC.md (scope, design tokens, phase), point out the conflict and ask before going ahead.
- When a decision changes, update the relevant SPEC.md section and add a line to its changelog (§12). Don't let the code drift from the spec.

## Guardrails
- Static Astro site on GitHub Pages. **No backend.**
- Use only the design tokens in `src/styles/tokens.css`. No hardcoded colors, sizes, or timings.
- Accessibility: WCAG 2.2 AA, keyboard-usable, visible focus, alt text required.
- Performance budget in SPEC.md §6.6. Target about 10 KB of JS per page.
- Animation: only the moments allowed in §6.7. Respect `prefers-reduced-motion`. Wrap hover effects in `(hover: hover)` and give touch a fallback.
- **No animation library** unless the reason is recorded in the SPEC.md changelog.
- Placeholder content is marked `[PLACEHOLDER: …]`. Never invent facts about Christian, and never ship a placeholder silently.

## Environment
- Windows 11 with PowerShell. Use PowerShell syntax for commands.
- GitHub user: `Christian-0606`. Repo: `Christian-0606.github.io`.
