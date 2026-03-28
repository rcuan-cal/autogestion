# Core Ecosystem: Design

## Architecture: Directory-Based State Machine

Instead of a single `tasks.md` file, the system uses the file system itself as a database and message queue.

### Directory Structure per Spec

```text
.agent/specs/[spec_name]/
├── requirements.md   # Business needs (Input for Feature Planner)
├── design.md         # Architecture/Diagrams (Output of Planner/Lead Dev)
└── tasks/            # The State Machine
    ├── todo/         # Pending tasks (Output of Planner)
    ├── in_progress/  # Active tasks (Moved by Orchestrator)
    ├── completed/    # Successful tasks (Moved by Lead Dev)
    └── failed/       # Failed tasks (Moved by Lead Dev)
```

### Lifecycle

1. Planner writes `01_setup.md` to `todo/`.
2. Orchestrator detects it, moves it to `in_progress/01_setup.md`, and calls Developer.
3. Developer executes, then moves it to `completed/01_setup.md`.
4. Orchestrator detects completion, grabs `02_api.md` from `todo/`, and repeats.
