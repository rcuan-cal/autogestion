# GEMINI.md - Master Constitutional Directive

## 1. Global Entry Point
- To start a new project or feature, create a `.md` file in `.agent/specs/`.
- The **Orchestrator** will automatically create the folder structure and move your file to `requirements.md`.

## 2. Directory-Based State Machine (PERT-Aware)
- Execution is governed by `plan.md`.
- **Transition Rules**:
  - `todo/` -> `in_progress/`: Handled ONLY by the **Orchestrator**.
  - `in_progress/` -> `completed/`: Handled ONLY by the **Lead Developer** (or assigned agent).
  - `in_progress/` -> `failed/`: Handled ONLY by the **Lead Developer** if blocked.

## 3. Parallelism & Sequential Flow
- Agents should respect that multiple tasks in `in_progress/` may exist across different specs or even the same spec if they are independent in the PERT plan.
- **Git Protocol**: Every time you move a file to `completed/`, perform a git commit with the task ID.
