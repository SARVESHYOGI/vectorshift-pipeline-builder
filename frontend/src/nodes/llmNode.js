// llmNode.js

import { BaseNode } from "../components/BaseNode";


export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      title="LLM"
      inputs={[
        { id: `${id}-system` },
        { id: `${id}-prompt` },
      ]}
      outputs={[{ id: `${id}-response` }]}
    >
      <div className="text-red-300 text-xs">
        This is a Large Language Model.
      </div>
    </BaseNode>
  );
};
