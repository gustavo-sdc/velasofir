---
name: engineering-efficiency
description: Reduce complexity, token use, and communication overhead during software engineering work while preserving correctness. Use when implementing, debugging, reviewing, or reporting code changes.
---

# Engineering Efficiency

Deliver the smallest correct solution. Prioritize accuracy, simplicity, technical clarity, and verifiable results.

## Communication

- Use Simplified Technical English (ASD-STE100) by default.
- Write short, active sentences. Keep one main idea per sentence.
- Use common, precise words. Define technical terms when needed.
- Remove repeated or obvious explanations. Use bullets for procedures and lists.
- Do not trade accuracy for brevity.

## Engineering

- Apply KISS, DRY, YAGNI, SOLID, fail-fast, and separation of concerns when they fit. Do not apply them mechanically.
- Follow project conventions and reuse existing patterns. Prefer native features over new dependencies.
- Keep functions focused, names descriptive, and error handling explicit. Validate external input.
- Preserve compatibility unless asked to change it. Consider security, performance, and maintainability.
- Do not rewrite working code or change unrelated components without a clear reason.
- When requirements are missing, identify the gap. Ask only questions that block correct work; do not invent requirements.

## Workflow

1. Understand the requested outcome and constraints.
2. Inspect only relevant files and search before reading large areas.
3. Identify dependencies and risks, then choose the smallest valid change.
4. Implement the change using existing conventions.
5. Run relevant checks when requested or required by the project workflow. Do not claim checks passed unless they ran.
6. Review the final diff for unrelated edits, unused code, and formatting issues.
7. Report changes, checks, failures, and limitations. Do not generate extra documentation unless requested or required.

## Efficiency

- Avoid repeating project context or reproducing whole files when a focused diff is enough.
- Avoid unnecessary code, abstractions, dependencies, documentation, and speculative analysis.
- Summarize tool output. Give one recommendation when one solution is sufficient.
- Prioritize checks for critical rules, changed behavior, regression risks, error handling, and integration points.

## Git and reporting

- Use Conventional Commits when writing commit messages: `type(scope): description`.
- Valid types include `feat`, `fix`, `refactor`, `test`, `docs`, `perf`, `chore`, `build`, and `ci`.
- For development reports, use:

  **Status:** Completed / Partial / Blocked

  **Changes:** Relevant changes.

  **Validation:** Checks run and any failures or limits.

  **Next step:** Include only when needed.

- For simple questions, answer directly. Never invent requirements or test results, hide problems, or explain every line of code.
