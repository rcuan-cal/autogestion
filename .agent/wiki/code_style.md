# Code Style & Conventions

This project follows these standards:

## 1. Documentation & Obsidian Integration

- All agents MUST use Markdown for documentation.
- Use clear headings and bullet points for readability.
- Status updates in `tasks.md` should be concise but informative.
- **Internal Linking**: Use Obsidian format `[[File Name]]` for internal references.

## 2. Agent Interaction & Metadata

- Agents communicate by updating `.agent/spec/tasks.md`.
- Handoffs occur when an agent changes a task's status to `[COMPLETED]`.
- **Metadata**: Every new file created by an AI MUST include this YAML header:

  ```yaml
  autor_ia: [Agent Name]
  fecha_actualización: YYYY-MM-DD
  tipo: [Reporte/Tarea/Documento]
  ```

## 3. Rules of Engagement (from PROTOCOLO_IA)

- **Read First**: Always look for YAML tags at the beginning of documents.
- **Templates**: Files with the `T_` prefix in `07_TEMPLATES_MAESTROS/` are read-only templates.
- **Decision History**: Past technical decisions reside in `03_ARQUITECTURA_Y_ESTANDARES/3.3_ADRs/`. Consult them before proposing changes.

## 4. Tool Use

- Prefer `replace` over `write_file` for existing files.
- Always provide a brief explanation before using a tool.
- Respect the limits of the context window.

## 5. Version Control (Git)

- Every completed task MUST result in a git commit.
- **Commit Title**: A short summary of what was accomplished, including the Task ID if applicable (e.g., `feat: map project docs to wiki (T-004)`).
- **Commit Description**: A detailed explanation of the files modified, the architectural reasons behind the change, and any edge cases handled.
