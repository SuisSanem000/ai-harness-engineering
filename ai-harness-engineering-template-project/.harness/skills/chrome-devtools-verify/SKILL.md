---
name: chrome-devtools-verify
description: Procedure for giving coding agents eyes on the rendered frontend via chrome-devtools-mcp to check console errors, network failures, accessibility tree, and responsive layout.
---

# Skill: Chrome DevTools Visual & DOM Verification

Use this skill after making UI or styling changes to verify the live application in a real browser via `ChromeDevTools/chrome-devtools-mcp` (configured in `.mcp.json` and `.gemini/settings.json`).

## Procedure
1. **Ensure Build & Tests Pass First**: Run `npm run verify` so static checks and unit tests are green before launching the browser.
2. **Start Dev Server**: Run `npm run dev` (default `http://localhost:5173`) in the background.
3. **Inspect with `chrome-devtools` MCP**:
   - Navigate to `http://localhost:5173`.
   - **Console & Network**: Inspect console messages and network requests; confirm zero uncaught exceptions, React warnings, or failed asset requests.
   - **Accessibility Tree / DOM Snapshot**: Take an accessibility snapshot and verify headings, button labels, checkboxes, and `aria-live` status regions match expected semantics.
   - **Interactive Flow**: Click filter buttons and toggle checklist items; confirm state updates and progress text updates cleanly.
   - **Responsive Check**: Resize viewport to mobile (`375x812`) and desktop (`1280x800`) to confirm zero horizontal overflow and clean alignment.
4. **Clean Up**: Stop the background dev server when verification is complete.
