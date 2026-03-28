# Nuestro Sabor de Scrum/Kanban (Metodología Ágil)

Este documento define cómo adaptamos los marcos de trabajo ágiles a la realidad de nuestro equipo para garantizar predictibilidad, calidad y bienestar.

## 1. El Tablero Híbrido (Scrumban)

Utilizamos un enfoque que combina las iteraciones de Scrum con el flujo visual y límites WIP de Kanban.

### Flujo de Estados (Columnas)

1. **Backlog**: Elementos priorizados pero no refinados.
2. **Ready (DoR)**: Historias con criterios de aceptación claros y estimación, listas para el Sprint.
3. **To Do (Sprint Backlog)**: Elementos comprometidos para el sprint actual.
4. **In Progress**: Trabajo activo. _(WIP Limit: N-Personas x 1.2)_
5. **In Review**: PR creado, esperando Code Review de un par.
6. **In QA/Testing**: Desplegado en Staging para validación.
7. **Ready for Deploy**: Aprobado por QA/PO, a la espera de ventana de pase a Producción.
8. **Done (DoD)**: En producción y monitoreado.

## 2. Ceremonias y Timeboxing

### Sprint Planning

- **Frecuencia**: Día 1 del Sprint.
- **Duración**: Máx 2 horas (para sprints de 2 semanas).
- **Objetivo**: Seleccionar el _Sprint Goal_, traer historias desde _Ready_ a _To Do_ basándose en la **Velocity histórica** del equipo. Desglosar historias en subtareas técnicas.

### Daily Standup

- **Frecuencia**: Diaria.
- **Duración**: 15 minutos exactos.
- **Formato (Flujo, no status report)**:
  - ¿Hay bloqueos o impedimentos en el tablero (de derecha a izquierda)?
  - ¿Qué elementos están cerca de terminar (Review/QA) y cómo ayudamos a pasarlos a Done?
  - ¿Qué haré hoy para avanzar el Sprint Goal?

### Backlog Refinement (Grooming)

- **Frecuencia**: Mitad del Sprint.
- **Duración**: 1 hora.
- **Objetivo**: El PO presenta futuras historias. El equipo técnica preguntas, define dependencias y estima usando **Planning Poker (Fibonacci)**.

### Sprint Review (Demo)

- **Frecuencia**: Penúltimo día del Sprint.
- **Duración**: 1 hora.
- **Objetivo**: Mostrar el software funcional a stakeholders, validar impacto y adaptar el backlog futuro.

### Sprint Retrospective

- **Frecuencia**: Último día del Sprint.
- **Duración**: 1 hora.
- **Objetivo**: Mejorar el proceso. Dinámica "Start/Stop/Continue" o "Mad/Sad/Glad". **Generar máximo 2 Action Items** para el siguiente sprint.

## 3. Manejo de Urgencias y Bugs

- **Fast-Track Lane (Expedite)**: Carril exclusivo para bugs críticos en Producción. Ignora límites WIP. Solo 1 item permitido a la vez en este carril.
- **Buffer de Mantenimiento**: Históricamente se reserva el 20% de la capacidad (Capacity) del sprint para deuda técnica o bugs menores. No se planifica el 100% del tiempo en Features.
