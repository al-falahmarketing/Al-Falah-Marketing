# Al-Falah Marketing

## Repository status

This repository is the public, sanitized source handoff for the Al-Falah Marketing website at `al-falahmarketing.com`.

## Important scope

- Treat the repository as the starting point for the project.
- Do not assume the repository contains production secrets, passwords, API keys, database credentials, private logs, or runtime databases.
- Never add secrets to this public repository.
- Backend configuration must use local environment variables or secure deployment secrets.
- Review the existing README and `.gitignore` before adding files.
- Preserve the current bilingual English/French behavior, theme toggle, consent handling, analytics behavior, and form flow unless the user explicitly requests a change.

## Website stack

The live website is a static multi-page HTML site with JavaScript, CSS, PHP endpoints, and media assets. Before changing behavior, inspect the relevant page and its shared scripts.

## Current handoff note

The repository has been checked on the `main` branch. It contains the sanitized front-end support files and project documentation. The full production page set, media library, PHP backend, and private runtime configuration still require a controlled export and review before being treated as complete.

## Safe development workflow

1. Inspect the existing files before editing.
2. Keep credentials and private runtime data outside Git.
3. Use placeholder environment variables for local development.
4. Test forms, bilingual content, consent behavior, theme switching, and responsive layouts.
5. Summarize changed files and remaining export gaps in each commit or pull request.
