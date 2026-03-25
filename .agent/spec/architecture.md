# System Architecture & Design

## Pattern: Blackboard Architecture
- **Shared State**: `.agent/spec/tasks.md` (The Blackboard).
- **Knowledge Sources**: Specialized Gemini CLI agents.
- **Controller**: A watcher script (`watcher.js`) that triggers agents based on blackboard events.

## Components
1. **.agent/spec/**: Dynamic project state (Requirements, Architecture, Tasks).
2. **.agent/wiki/**: Static knowledge and conventions (Code Style, Resolutions).
3. **.agent/agents/**: Agent role definitions (Personas).
4. **GEMINI.md**: Global constitutional rules for all agents.
5. **watcher.js**: Orchestration logic using `chokidar`.

## Integration with Existing Project
- Agents should leverage documentation in `00_CENTRO_DE_MANDO` for team protocols.
- Coding standards should follow `03_ARQUITECTURA_Y_ESTANDARES/`.
