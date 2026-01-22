// textNode.js

import { useState } from "react";
import { BaseNode } from "../components/BaseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");

  return (
    <BaseNode title="Text" outputs={[{ id: `${id}-output` }]}>
      <label className="block">
        <span className="text-[11px] text-slate-400">Text</span>
        <input
          className="mt-1 w-full rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
          type="text"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
        />
      </label>
    </BaseNode>
  );
};
