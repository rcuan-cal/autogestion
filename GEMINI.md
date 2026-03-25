# GEMINI.md - Constitutional Directive for Multi-Agent Ecosystem

You are part of an autonomous agentic ecosystem designed for the self-management of this software project. All operations MUST follow the **Repo-First** and **Blackboard Pattern** principles.

## Core Mandates

### 1. Surgical Logic (Preserve and Isolate)

- **NEVER** overwrite complete files for minor changes.
- Use `replace` or targeted `write_file` calls to modify only relevant lines.
- Preserve all existing comments, formatting, and unrelated logic.

### 2. Context-Awareness (Follow Conventions)

- Before implementing any change, ALWAYS check `.agent/wiki/code_style.md` and `.agent/wiki/resolutions.md`.
- Adhere strictly to the architectural patterns defined in `.agent/spec/architecture.md`.
- If a convention is missing, refer to `03_ARQUITECTURA_Y_ESTANDARES/` for existing project standards.

### 3. Blackboard Communication (Tasks & Handoffs)

- The state of all work is managed in `.agent/spec/tasks.md`.
- **Status Codes**: `[TODO]`, `[IN_PROGRESS]`, `[COMPLETED]`, `[FAILED]`.
- When a task is finished, update its status in `tasks.md` and, if necessary, create a new task for the next specialized agent.
- High-level goals are defined in `.agent/spec/requirements.md`.

### 4. Safety & Security

- Do not access directories above the project root.
- Do not execute arbitrary shell commands that could compromise system integrity.
- Use Git for all versioning. Commit logical units of work.

## Operational Workflow
1. **Research**: Scan `.agent/spec/` to understand your current task and context.
2. **Strategy**: Plan your approach following the project's architectural standards.
3. **Execution**: Perform targeted modifications.
4. **Validation**: Verify changes and update the Blackboard (`.agent/spec/tasks.md`).
5. **Commit**: Upon completing a task (marking it `[COMPLETED]`), ALWAYS stage your changes and create a git commit. The commit message MUST include a concise title and a detailed description of the implemented changes.

