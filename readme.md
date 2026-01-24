# VectorShift Pipeline Builder

A visual, node-based pipeline editor built with **React**, **ReactFlow**, **Tailwind CSS**, and **FastAPI**.

This project was completed as part of the **VectorShift Frontend Technical Assessment**.

---

## 🚀 Features

### 1. Reusable Node Abstraction
- All nodes are rendered through a single `BaseNode` component.
- `BaseNode` standardizes:
  - Layout
  - Styling
  - Input/output handle rendering
  - Header actions (delete button)
- New node types can be added by configuration without duplicating layout or handle logic.

---

### 2. Refactored Core Nodes
- InputNode
- OutputNode
- LLMNode
- TextNode

All original nodes now use the `BaseNode` abstraction.

---

### 3. Demo Nodes (Abstraction Showcase)
Five additional nodes were added to demonstrate scalability and flexibility:

- MergeNode (fan-in)
- SplitNode (fan-out)
- FormatNode (transform)
- DelayNode (timing)
- LoggerNode (debugging)

Each node uses the same `BaseNode` layout and handle logic.

---

### 4. Smart Text Node

The Text node supports:

- Auto-resizing textarea
- Dynamic input handles generated from `{{variables}}`

Example:
```
Hello {{name}}, your score is {{score}}
```

Creates two input handles:
- name
- score

Handles are added/removed automatically as variables change.

---

### 5. Delete Node UX

- Each node has a ❌ delete button in the header.
- Clicking it removes:
  - The node
  - All connected edges
- Deletion is handled through the Zustand store to avoid state desynchronization.

---

### 6. Drag-and-Drop Pipeline Builder

- Nodes can be dragged from the toolbar into the canvas.
- Nodes can be connected using ReactFlow handles.
- Supports fan-in and fan-out connections.

---

### 7. Backend Integration (Pipeline Validation)

The frontend integrates with a FastAPI backend that:

- Accepts `{ nodes, edges }` payloads
- Counts nodes
- Counts edges
- Validates whether the graph is a DAG
- Returns:

```json
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}
```

---

## 🛠 Tech Stack

### Frontend
- React
- ReactFlow
- Tailwind CSS
- Zustand

### Backend
- Python
- FastAPI
- Pydantic

---

## ▶️ How to Run

### 1. Frontend

```bash
npm install
npm start
```

The app will run at:
```
http://localhost:3000
```

---

### 2. Backend

```bash
cd backend
uvicorn main:app --reload
```

The API will run at:
```
http://localhost:8000
```

---

## 📦 Submit Pipeline

1. Drag nodes into the canvas
2. Connect them with edges
3. Click **Submit Pipeline**

You will see an alert with:

- Number of nodes
- Number of edges
- Whether the pipeline is a DAG

---

## 🧠 Design Notes

- All nodes use a shared `BaseNode` abstraction for layout, styling, and handle logic.
- State is stored in a Zustand store to ensure a single source of truth.
- Node configuration fields (e.g., Input name/type, Text value) are persisted to the store.
- The Text node dynamically generates handles from template variables.
- The backend ignores extra UI fields using `extra = "ignore"` in Pydantic models.
- DAG validation is implemented using DFS with a recursion stack.

---


## 📌 Assignment Mapping

| Requirement                         | Status |
|-------------------------------------|--------|
| Node abstraction                    | ✅     |
| Five new demo nodes                 | ✅     |
| Unified styling                     | ✅     |
| Smart Text node                     | ✅     |
| Dynamic input handles               | ✅     |
| Backend integration                 | ✅     |
| DAG validation                      | ✅     |

---

## 👤 Author

Built as part of the VectorShift Frontend Technical Assessment.

---

## 🏁 Final Notes

This project focuses on:

- Clean component abstraction
- State correctness
- UI consistency
- Backend correctness
- Extensibility

The goal was to demonstrate scalable UI architecture rather than implementing full pipeline execution logic.

