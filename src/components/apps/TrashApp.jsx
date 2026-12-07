import { useState } from "react";
import { RECYCLE_BIN_FILES } from "../../Data/profile";
import { FileIcon } from "../Icons";

export default function TrashApp() {
  const [selectedId, setSelectedId] = useState(RECYCLE_BIN_FILES[0].id);
  const selected = RECYCLE_BIN_FILES.find((f) => f.id === selectedId) || RECYCLE_BIN_FILES[0];

  return (
    <div className="space-y-3 font-mono text-xs h-full flex flex-col">
      <div className="space-y-1">
        {RECYCLE_BIN_FILES.map((file) => {
          const active = file.id === selected.id;
          return (
            <button
              key={file.id}
              onClick={() => setSelectedId(file.id)}
              className={`w-full flex items-center justify-between p-2 rounded transition-colors cursor-pointer ${
                active ? "bg-[#E8F3FC] text-[#1F2E3B]" : "hover:bg-[#E8F3FC]/60 text-[#24384A]"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <FileIcon kind={file.kind} className="w-4 h-4 text-[#3E8ED9] shrink-0" />
                <span className="truncate">{file.name}</span>
              </div>
              <span className="text-[#7E97AC] shrink-0 ml-2">{file.size}</span>
            </button>
          );
        })}
      </div>

      <div className="flex-1 min-h-0 border border-[#CFE3F2] rounded-lg bg-[#17232D] text-[#D6EAF7] p-3 overflow-auto">
        <div className="text-[10px] uppercase tracking-wider text-[#5FB5E8] mb-2">
          {selected.previewTitle}
        </div>
        <div className="space-y-1 text-[11px] leading-relaxed">
          {selected.preview.map((line, idx) => (
            <div key={idx} className="whitespace-pre-wrap">
              {line || " "}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
