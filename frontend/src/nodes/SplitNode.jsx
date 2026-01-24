import { BaseNode } from "../components/BaseNode";

export const SplitNode = ({ id }) => {
    return (
        <BaseNode
            id={id}
            title="Split"
            inputs={[{ id: `${id}-input` }]}
            outputs={[
                { id: `${id}-out1` },
                { id: `${id}-out2` },
            ]}
        >
            <div className="text-xs text-slate-300">
                Splits one input into two outputs.
            </div>
        </BaseNode>
    );
};
