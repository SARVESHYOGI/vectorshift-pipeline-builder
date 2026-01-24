import { BaseNode } from "../components/BaseNode";

export const LoggerNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Logger"
      inputs={[{ id: `${id}-input` }]}
    >
      <div className="text-xs text-slate-300">
        Logs input value for debugging.
      </div>
    </BaseNode>
  );
};
