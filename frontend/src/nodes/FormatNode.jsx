import { BaseNode } from "../components/BaseNode";

export const FormatNode = ({ id }) => {
    return (
        <BaseNode
            id={id}
            title="Format"
            inputs={[{ id: `${id}-text` }]}
            outputs={[{ id: `${id}-formatted` }]}
        >
            <div className="text-xs text-slate-300">
                Formats text (trim, lowercase, etc.).
            </div>
        </BaseNode>
    );
};
