import { BaseNode } from "../components/BaseNode";

export const DelayNode = ({ id }) => {
    return (
        <BaseNode
            id={id}
            title="Delay"
            inputs={[{ id: `${id}-input` }]}
            outputs={[{ id: `${id}-output` }]}
        >
            <div className="text-xs text-slate-300">
                Delays execution before passing output.
            </div>
        </BaseNode>
    );
};
