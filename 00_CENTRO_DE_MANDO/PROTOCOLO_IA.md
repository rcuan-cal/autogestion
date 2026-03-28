# Protocolo de Interacción para Agentes de IA 🤖

Este documento define las reglas de cómo un agente de IA debe interactuar con este repositorio de conocimiento.

## 1. Reglas de Lectura

- Siempre busca etiquetas YAML al inicio de los documentos para entender el contexto.
- Si un archivo tiene el prefijo `T_`, es una plantilla; no lo modifiques, úsalo para crear nuevos archivos.
- Las decisiones técnicas pasadas residen en `03_ARQUITECTURA_Y_ESTANDARES/3.3_ADRs/`. Consúltalas antes de proponer cambios arquitectónicos.

## 2. Reglas de Escritura/Actualización

- **Atomicidad**: Realiza cambios pequeños y específicos.
- **Enlaces**: Utiliza el formato de Obsidian `[[Nombre del Archivo]]` para referencias internas.
- **Metadatos**: Cada nuevo archivo creado por una IA debe incluir:
  ```yaml
  autor_ia: [Nombre del Agente]
  fecha_actualización: YYYY-MM-DD
  tipo: [Reporte/Tarea/Documento]
  ```

## 3. Personalidades Disponibles

Los prompts para activar comportamientos específicos están en `05_INTELIGENCIA_ARTIFICIAL/5.1_PROMPTS_EXPERTOS/`.
