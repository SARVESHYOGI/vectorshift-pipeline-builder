import { useStore } from "./store";

export const SubmitButton = () => {
    const handleSubmit = async () => {
        const { nodes, edges } = useStore.getState();

        try {
            const res = await fetch("http://localhost:8000/pipelines/parse", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nodes, edges }),
            });

            const data = await res.json();

            alert(
                `Pipeline Analysis\n\n` +
                `Nodes: ${data.num_nodes}\n` +
                `Edges: ${data.num_edges}\n` +
                `Is DAG: ${data.is_dag}`
            );
        } catch (err) {
            console.error("Submit failed:", err);
            alert("Failed to submit pipeline to backend.");
        }
    };

    return (
        <div className="flex items-center justify-center py-4 bg-gray-200 h-16">
            <button
                onClick={handleSubmit}
                className="rounded-lg bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-500 transition"
            >
                Submit Pipeline
            </button>
        </div>
    );
};
