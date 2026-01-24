// inputNode.js


import { useState } from "react";
import { BaseNode } from "../components/BaseNode";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [inputType, setInputType] = useState(data?.inputType || "Text");

  return (
    <BaseNode id={id} title="Input" outputs={[{ id: `${id}-value` }]}>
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
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
};
