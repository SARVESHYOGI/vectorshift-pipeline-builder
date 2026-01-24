import { BaseNode } from "../components/BaseNode";

export const MergeNode = ({ id }) => {
    return (
        <BaseNode
            id={id}
            title="Merge"
            inputs={[{ id: `${id}-left` }, { id: `${id}-right` }]}
            outputs={[{ id: `${id}-merged` }]}
        >
            <div className="text-xs text-slate-300">
                Merges two inputs into one output.
            </div>
        </BaseNode>
    );
};
