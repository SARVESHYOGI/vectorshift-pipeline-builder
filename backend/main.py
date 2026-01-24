from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Node(BaseModel):
    id: str
    class Config:
        extra = "ignore"

class Edge(BaseModel):
    source: str
    target: str

    class Config:
        extra = "ignore"

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

@app.post("/pipelines/parse")
def parse_pipeline(p: Pipeline):
    num_nodes = len(p.nodes)
    num_edges = len(p.edges)

    graph: Dict[str, List[str]] = {n.id: [] for n in p.nodes}
    for e in p.edges:
        if e.source in graph and e.target in graph:
            graph[e.source].append(e.target)

    visited = set()
    stack = set()

    def has_cycle(v: str) -> bool:
        visited.add(v)
        stack.add(v)

        for nei in graph.get(v, []):
            if nei not in visited:
                if has_cycle(nei):
                    return True
            elif nei in stack:
                return True

        stack.remove(v)
        return False

    is_dag = True
    for node in graph:
        if node not in visited:
            if has_cycle(node):
                is_dag = False
                break

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }
