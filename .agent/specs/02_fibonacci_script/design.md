# Design and Architecture: Fibonacci Script

## Overview
The goal is to provide a reliable and efficient way to calculate the n-th Fibonacci number using JavaScript.

## Technical Approach
We will use an **Iterative Algorithm** instead of a recursive one.

### Why Iterative?
1.  **Time Complexity**: O(n). We only traverse once from 2 to n.
2.  **Space Complexity**: O(1). We only store the last two values in the sequence (`prev` and `curr`), avoiding the O(n) stack space required by recursion.
3.  **Efficiency**: Prevents stack overflow errors for large values of `n`.

## Components
- `fibonacci.js`: Contains the core logic and exports the function.
- `test_fibonacci.js`: A simple test runner to verify correctness for base cases and known values.

## Mermaid Diagram
```mermaid
graph TD
    A[Start] --> B{n <= 1?}
    B -- Yes --> C[Return n]
    B -- No --> D[Initialize prev=0, curr=1]
    D --> E[Loop from i=2 to n]
    E --> F[next = prev + curr]
    F --> G[prev = curr, curr = next]
    G --> H{i == n?}
    H -- No --> E
    H -- Yes --> I[Return curr]
    I --> J[End]
```
