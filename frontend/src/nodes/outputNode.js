// outputNode.js

import { useState } from "react";
import { BaseNode } from "../components/BaseNode";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );
  const [outputType, setOutputType] = useState(data?.outputType || "Text");

  return (
    <BaseNode id={id} title="Output" inputs={[{ id: `${id}-value` }]}>
      <label className="block">
        <span className="text-[11px] text-slate-400">Name</span>
        <input
          className="mt-1 w-full rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
          type="text"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
        />
      </label>

      <label className="block">
        <span className="text-[11px] text-slate-400">Type</span>
        <select
          className="mt-1 w-full rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </label>
    </BaseNode>
  );
};
