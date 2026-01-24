import { useEffect, useMemo, useRef, useState } from "react";
import { BaseNode } from "../components/BaseNode";
import { useStore } from "../store";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);
  const updateNodeField = useStore((s) => s.updateNodeField);
  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + "px";
  }, [currText]);

  const inputHandles = useMemo(() => {
    const regex = /{{\s*([a-zA-Z_$][\w$]*)\s*}}/g;
    const matches = [...currText.matchAll(regex)];
    const vars = [...new Set(matches.map((m) => m[1]))];

    return vars.map((v) => ({ id: `${id}-${v}`, name: v }));
  }, [currText, id]);

  return (
    <BaseNode
      id={id}
      title="Text"
      inputs={inputHandles}
      outputs={[{ id: `${id}-output` }]}
    >
      <label className="block">
        <span className="text-[11px] text-slate-400">Text</span>
        <textarea
          ref={textareaRef}
          className="mt-1 w-full resize-none rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-xs leading-relaxed focus:outline-none focus:ring-1 focus:ring-sky-500"
          value={currText}
          rows={1}
          placeholder="Enter text with {{variables}}..."
          onChange={(e) => {
            setCurrText(e.target.value);
            updateNodeField(id, "text", e.target.value);
          }}
        />
      </label>

      {inputHandles.length > 0 && (
        <div className="text-[10px] text-slate-400">
          Inputs: {inputHandles.map((h) => h.name).join(", ")}
        </div>
      )}
    </BaseNode>
  );
};
