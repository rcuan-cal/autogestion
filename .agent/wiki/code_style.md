# Code Style & Conventions

This project follows these standards:

## 1. Documentation
- All agents MUST use Markdown for documentation.
- Use clear headings and bullet points for readability.
- Status updates in `tasks.md` should be concise but informative.

## 2. Agent Interaction
- Agents communicate by updating `.agent/spec/tasks.md`.
- Handoffs occur when an agent changes a task's status to `[COMPLETED]` and optionally creates a new task for another role.

## 3. Tool Use
- Prefer `replace` over `write_file` for existing files.
- Always provide a brief explanation before using a tool.
- Respect the limits of the context window.
