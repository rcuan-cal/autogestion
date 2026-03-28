# Core Ecosystem: Requirements

## Goal

Establish a self-managing multi-agent ecosystem using a Directory-Based State Machine.

## Requirements

1. **Isolated Contexts:** Every epic or feature must reside in its own `.agent/specs/[feature_name]/` directory.
2. **Task State Machine:** Tasks must move physically between `todo/`, `in_progress/`, `completed/`, and `failed/` directories within their respective spec.
3. **Automated Handoffs:** The system must automatically detect new tasks, move them to `in_progress`, and assign them to the correct agent.
4. **Sequential Execution:** Tasks must be executed sequentially (01, 02, 03) to prevent dependency conflicts.
