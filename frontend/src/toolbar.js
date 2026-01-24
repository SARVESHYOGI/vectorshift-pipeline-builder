// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    return (
        <div className="flex justify-center items-center bg-slate-200 h-20">
            <div className="p-3 rounded-lg">
                <div className="flex flex-wrap gap-2">
                    <DraggableNode type="customInput" label="Input" />
                    <DraggableNode type="llm" label="LLM" />
                    <DraggableNode type="customOutput" label="Output" />
                    <DraggableNode type="text" label="Text" />
                    <DraggableNode type="merge" label="Merge" />
                    <DraggableNode type="split" label="Split" />
                    <DraggableNode type="format" label="Format" />
                    <DraggableNode type="delay" label="Delay" />
                    <DraggableNode type="logger" label="Logger" />
                </div>
            </div>
        </div>
    );
};

