import React from "react";
import { Folder, FileCode, Layers, Code, FileText, Clipboard, Cpu } from "lucide-react";
import { FRAMEWORK_FILES, FRAMEWORK_FEATURES, FrameworkFile } from "../frameworkData";

interface CodeExplorerProps {
  selectedFile: FrameworkFile;
  setSelectedFile: (file: FrameworkFile) => void;
  searchFileText: string;
  setSearchFileText: (text: string) => void;
  copiedCodeFlag: boolean;
  copyCodeToClipboard: () => void;
  filteredFiles: FrameworkFile[];
}

export function CodeExplorer({
  selectedFile,
  setSelectedFile,
  searchFileText,
  setSearchFileText,
  copiedCodeFlag,
  copyCodeToClipboard,
  filteredFiles,
}: CodeExplorerProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
      {/* Left Column: Repository File Tree & Capabilities Checklist */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* Repository File Tree Map */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Folder className="w-4 h-4 text-indigo-500" />
              <span className="font-semibold text-sm text-slate-800">playwright-enterprise-framework</span>
            </div>
            <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md text-[9px] font-mono font-bold border border-slate-205">ROOT</span>
          </div>

          <div className="relative mb-3">
            <input
              type="text"
              placeholder="Search repository files..."
              value={searchFileText}
              onChange={(e) => setSearchFileText(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
            />
          </div>

          {/* Tree list */}
          <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
            {filteredFiles.map((file) => {
              const isSelected = selectedFile.name === file.name;
              return (
                <button
                  key={file.path}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all border ${
                    isSelected 
                      ? "bg-indigo-50/75 border-indigo-200 text-indigo-700 font-semibold" 
                      : "border-transparent text-slate-600 hover:text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs truncate">
                    <FileCode className={`w-3.5 h-3.5 min-w-[14px] ${isSelected ? "text-indigo-600" : "text-slate-400"}`} />
                    <span className="truncate font-mono">{file.name}</span>
                  </div>
                  <span className={`text-[8px] uppercase tracking-wider font-mono font-bold px-1.5 py-0.5 rounded border ${
                    isSelected 
                      ? "bg-indigo-100 text-indigo-700 border-indigo-200" 
                      : "bg-slate-100 text-slate-500 border-slate-205"
                  }`}>
                    {file.category}
                  </span>
                </button>
              );
            })}
            {filteredFiles.length === 0 && (
              <p className="text-xs text-slate-400 text-center py-4">No matching files</p>
            )}
          </div>
        </div>

        {/* Capabilities Checklist */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
            <Layers className="w-4 h-4 text-emerald-500" />
            <span className="font-semibold text-sm text-slate-800">Capabilities Checklist</span>
          </div>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
            {FRAMEWORK_FEATURES.map((feat) => {
              const isLinkedToFile = selectedFile.featureId === feat.id;
              return (
                <div 
                  key={feat.id} 
                  className={`p-3.5 rounded-xl border transition-all ${
                    isLinkedToFile 
                      ? "bg-amber-50/60 border-amber-300 ring-1 ring-amber-200 text-slate-900" 
                      : "bg-white border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-1.5 mb-1">
                    <span className="text-xs font-bold text-slate-900 leading-snug">
                      {feat.id}. {feat.title}
                    </span>
                    <span className={`px-1.5 py-0.2 shrink-0 text-[8px] tracking-wider uppercase font-mono font-bold rounded border ${
                      feat.badge === "Core" ? "bg-blue-50 text-blue-700 border-blue-150" :
                      feat.badge === "Advanced" ? "bg-purple-50 text-purple-700 border-purple-150" :
                      feat.badge === "Ops" ? "bg-emerald-50 text-emerald-700 border-emerald-150" :
                      "bg-amber-50 text-amber-700 border-amber-150"
                    }`}>
                      {feat.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-505 text-slate-500 leading-relaxed mb-2.5">
                    {feat.description}
                  </p>
                  
                  {/* Expanded Best Practice & Interview Insights */}
                  <div className="border-t border-slate-100 pt-2 text-[10px] space-y-1.5">
                    <div className="text-slate-650">
                      <span className="text-slate-400 font-semibold font-mono text-[9px] uppercase tracking-wider block mb-0.5">Auto-Best Practice</span>
                      <span className="text-slate-700">{feat.bestPractice}</span>
                    </div>
                    <div className="bg-indigo-50/50 p-2 rounded-lg border border-indigo-100/55">
                      <span className="text-indigo-500 font-semibold text-[9px] font-mono uppercase tracking-wider block mb-0.5">Interviewer Focus Key</span>
                      <span className="text-slate-700 italic">"{feat.interviewInsight}"</span>
                    </div>
                  </div>

                  {/* Highlighting File Option */}
                  {FRAMEWORK_FILES.some((f) => f.featureId === feat.id) && (
                    <button
                      onClick={() => {
                        const f = FRAMEWORK_FILES.find((f) => f.featureId === feat.id);
                        if (f) setSelectedFile(f);
                      }}
                      className="mt-3 text-[10px] text-indigo-600 hover:text-indigo-750 font-bold flex items-center gap-1 transition-all"
                    >
                      <Code className="w-3.5 h-3.5" />
                      <span>Inspect associated code file</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Right Column: Code Viewer & Architectural diagrams */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        
        {/* File and Copy Control Box */}
        <div className="bg-white p-5 rounded-t-2xl border-t border-x border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span className="font-mono text-xs text-slate-800 font-bold">{selectedFile.path}</span>
            </div>
            <p className="text-xs text-slate-500 mt-1.5 max-w-xl">
              {selectedFile.description}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={copyCodeToClipboard}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-900 border border-slate-805 text-white hover:bg-slate-800 transition-all active:scale-95 shadow-sm shadow-slate-950/20"
            >
              <Clipboard className="w-3.5 h-3.5 text-slate-400" />
              <span>{copiedCodeFlag ? "Copied!" : "Copy Code"}</span>
            </button>
          </div>
        </div>

        {/* Code Block - Dark VS-code Theme retains native readability */}
        <div className="bg-slate-950 rounded-b-2xl border-b border-x border-slate-900 shadow-xl overflow-hidden flex-1 flex flex-col">
          <div className="px-4 py-2 border-b border-slate-900 bg-slate-900 flex items-center justify-between text-[10px] font-mono text-slate-500">
            <span>TypeScript Editor Layer</span>
            <span>utf-8</span>
          </div>

          <div className="flex-1 overflow-auto max-h-[500px] p-5 font-mono text-xs text-emerald-400 bg-black/40 select-text leading-relaxed whitespace-pre">
            {selectedFile.code}
          </div>
        </div>

        {/* Explanatory banner */}
        <div className="p-5 bg-indigo-50/70 border border-indigo-100 rounded-2xl flex gap-3.5 items-start shadow-sm">
          <Cpu className="w-5 h-5 text-indigo-600 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider mb-1 font-sans">
              Understanding the Fixture Architecture
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed font-sans">
              Instead of instantiating individual Page Objects inside every test file, Playwright's custom fixture structure (implemented in <code className="text-indigo-600 font-semibold font-mono text-[11px] bg-slate-100 px-1 py-0.5 rounded">fixtures/baseFixture.ts</code>) resolves them automatically.
              When you call <code className="text-emerald-700 font-mono text-[11px] bg-slate-100 border border-slate-200 px-1 py-0.5 rounded">{"test(\"run\", async ({ loginPage, homePage }) => ...)"}</code>, Playwright automatically performs the dependency injection, starts the browser, builds the class models, and provides clean hook execution contexts without raw boilerplate logic.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
