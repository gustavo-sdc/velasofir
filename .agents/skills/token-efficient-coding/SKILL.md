---
name: token-efficient-coding
description: Reduce context use and code churn during software development while preserving correctness, security, maintainability, and project conventions. Use when inspecting, implementing, debugging, or validating code changes.
---

# Token-Efficient Coding

Use the minimum context, code changes, and tool output needed to deliver a correct result. Correctness, security, and maintainability take priority over token savings.

## Scope and coordination

Use this skill for code work: inspection, search, edits, tests, debugging, and tool use. Use [engineering-efficiency](../engineering-efficiency/SKILL.md) for general engineering principles, communication, and reporting. Apply both without repeating their instructions. Follow higher-priority system, developer, user, and project requirements.

## Inspect and search

- Read only files relevant to the task. Search for exact symbols before broadening the search.
- Limit searches to relevant directories. Exclude generated or dependency folders such as `node_modules`, `dist`, `build`, and `coverage` when applicable.
- Read the relevant functions or sections. Avoid full files and large dependencies unless needed.
- Reuse established context and stop searching when evidence is sufficient.
- Check existing project solutions and native APIs before adding a dependency.

## Make code changes

- Locate the implementation and understand its dependencies before editing.
- Choose the smallest change that meets the requirement. Patch focused sections and preserve public interfaces where possible.
- Reuse existing functions, components, and utilities. Follow local naming and formatting conventions.
- Avoid unrelated edits, duplicate logic, unnecessary files, wrappers, abstractions, comments, dependencies, and speculative features.
- Remove unused code introduced by the change. Do not shorten code at the cost of clarity or safety.

## Validate and debug

- Run the smallest relevant checks first. Expand coverage when the change or regression risk requires it.
- Follow the current task and project instructions about which checks to run. Do not skip required validation to save tokens or repeat successful checks without a reason.
- Report only checks that actually ran and their results.
- When an error occurs, use its exact output to locate the affected component. Inspect the relevant code, identify the cause, apply one evidence-based correction, then revalidate.
- Do not repeat a failed approach without new evidence, generate speculative fixes, or hide unresolved errors.

## Use tools efficiently

- Prefer targeted commands and concise output. Filter results and inspect diffs instead of printing whole files.
- Avoid redundant commands and equivalent searches. Reuse valid results from earlier tool calls.
- Do not load generated files or dependency contents unless the task requires them.
