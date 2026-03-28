# Resolutions Wiki (Lessons Learned)

This document tracks solved errors and architectural pivots to avoid repeating mistakes.

## [2026-03-25] Initialization

- **Issue**: Attempting to create multiple directories with `mkdir -p` failed in Windows PowerShell.
- **Resolution**: Use `New-Item -ItemType Directory` or run multiple `mkdir` commands sequentially.
- **Precedent**: Always use PowerShell-native or compatible syntax for shell operations on this OS.
