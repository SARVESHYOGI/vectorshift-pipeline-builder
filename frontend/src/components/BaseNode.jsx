import { Handle, Position } from "reactflow";

export const BaseNode = ({
    title,
    inputs = [],
    outputs = [],
    children,
    className = "",
}) => {
    return (
        <div
            className={`w-[200px] rounded-xl border border-slate-700 bg-slate-900 text-slate-100 shadow-lg ${className}`}
        >
            <div className="rounded-t-xl border-b border-slate-700 bg-slate-800 px-3 py-2 text-sm font-semibold text-sky-300">
                {title}
            </div>

            <div className="px-3 py-2 text-xs space-y-2">{children}</div>

            {inputs.map((h, i) => (
                <Handle
                    key={h.id}
                    id={h.id}
                    type="target"
                    position={Position.Left}
                    className="!bg-sky-400"
                    style={{ top: 45 + i * 22 }}
                />
            ))}

            {outputs.map((h, i) => (
                <Handle
                    key={h.id}
                    id={h.id}
                    type="source"
                    position={Position.Right}
                    className="!bg-emerald-400"
                    style={{ top: 45 + i * 22 }}
                />
            ))}
        </div>
    );
};
