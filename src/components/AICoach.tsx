import React from "react";
import { UserCheck, Bot, HelpCircle, MessageSquare, RotateCcw, Sparkles, Clipboard } from "lucide-react";
import { motion } from "motion/react";

interface AICoachProps {
  coachMode: "interview" | "generator";
  setCoachMode: (mode: "interview" | "generator") => void;
  chatInput: string;
  setChatInput: (input: string) => void;
  chatHistory: Array<{ role: "assistant" | "user"; content: string }>;
  isAILoading: boolean;
  handleSendToCoach: () => void;
  genPrompt: string;
  setGenPrompt: (prompt: string) => void;
  generatedCodeResult: string;
  isCodeGenLoading: boolean;
  handleGenerateCode: () => void;
  chatEndRef: React.RefObject<HTMLDivElement | null>;
}

export function AICoach({
  coachMode,
  setCoachMode,
  chatInput,
  setChatInput,
  chatHistory,
  isAILoading,
  handleSendToCoach,
  genPrompt,
  setGenPrompt,
  generatedCodeResult,
  isCodeGenLoading,
  handleGenerateCode,
  chatEndRef,
}: AICoachProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn font-sans">
      
      {/* Left Column submenu control */}
      <div className="lg:col-span-3 flex flex-col gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-205 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-mono">Choose Assistant Mode</span>
          
          <div className="space-y-2 mt-3">
            <button
              onClick={() => setCoachMode("interview")}
              className={`w-full text-left p-3 rounded-xl text-xs font-bold flex items-center justify-between border transition-all ${
                coachMode === "interview"
                  ? "bg-purple-50 border-purple-205 text-purple-800"
                  : "bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800"
              }`}
            >
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 shrink-0" />
                <span>Technical Trainer</span>
              </div>
              <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-ping shrink-0" />
            </button>

            <button
              onClick={() => setCoachMode("generator")}
              className={`w-full text-left p-3 rounded-xl text-xs font-bold flex items-center justify-between border transition-all ${
                coachMode === "generator"
                  ? "bg-indigo-50 border-indigo-205 text-indigo-800"
                  : "bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800"
              }`}
            >
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 shrink-0" />
                <span>AI Spec Creator</span>
              </div>
            </button>
          </div>
        </div>

        {/* Trainer core info */}
        <div className="p-4 bg-indigo-50/70 border border-indigo-110 border-indigo-100 rounded-xl text-[11px] leading-relaxed text-indigo-905 text-indigo-900 shadow-sm">
          <div className="flex items-center gap-1.5 font-bold mb-1.5 uppercase tracking-wider text-[9.5px]">
            <HelpCircle className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Interview Core Cheat</span>
          </div>
          When asked about Page Objects, highlight the base extended fixture orchestration. Describe standard environment configuration files under docker limits to receive top marks!
        </div>
      </div>

      {/* Right Content Panel */}
      <div className="lg:col-span-9 flex flex-col min-h-[500px]">
        
        {/* SUBMODE A: INTERVIEW COACH */}
        {coachMode === "interview" && (
          <div className="flex-1 bg-white rounded-2xl border border-slate-205 shadow-sm flex flex-col overflow-hidden">
            
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between select-none">
              <div className="flex items-center gap-2.5">
                <Bot className="w-4 h-4 text-purple-600 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Lead Automation SDET Reviewer</span>
                  <span className="text-[10px] text-slate-400 block font-mono">playwright-enterprise-framework</span>
                </div>
              </div>
              <span className="px-2 py-0.5 text-[9px] uppercase tracking-wider font-mono font-bold bg-purple-50 text-purple-700 border border-purple-100 rounded-lg">
                Trainer Simulator Active
              </span>
            </div>

            {/* Chats messages */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4 max-h-[365px]">
              {chatHistory.map((chat, idx) => {
                const isBot = chat.role === "assistant";
                return (
                  <div key={idx} className={`flex items-start gap-3 max-w-[85%] ${isBot ? "" : "ml-auto flex-row-reverse"}`}>
                    <div className={`p-2.5 rounded-full shrink-0 ${isBot ? "bg-purple-50 text-purple-600 border border-purple-100" : "bg-indigo-55 bg-indigo-50 text-indigo-600 border border-indigo-100"}`}>
                      {isBot ? <MessageSquare className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                    </div>
                    
                    <div className={`p-4 rounded-2xl text-xs leading-relaxed shadow-sm ${
                      isBot 
                        ? "bg-slate-50 border border-slate-150 text-slate-800 rounded-tl-sm font-sans" 
                        : "bg-indigo-600 text-white rounded-tr-sm font-medium"
                    }`}>
                      {chat.content}
                    </div>
                  </div>
                );
              })}

              {isAILoading && (
                <div className="flex items-start gap-3 max-w-md animate-pulse">
                  <div className="p-2.5 rounded-full bg-purple-50 text-purple-600 shrink-0">
                    <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="p-4 rounded-xl text-xs bg-slate-50 border border-slate-150 text-slate-500 rounded-tl-sm shadow-sm font-sans">
                    Evaluating and formulating our next inquiry...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input bottom form */}
            <div className="p-4 border-t border-slate-100 bg-slate-50">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendToCoach();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="State your answer or explore custom Playwright architectures..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium transition"
                />
                <button
                  type="submit"
                  disabled={isAILoading || !chatInput.trim()}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-50 transition-all font-semibold active:scale-95 text-nowrap"
                >
                  Submit Answer
                </button>
              </form>
            </div>

          </div>
        )}

        {/* SUBMODE B: SPEC CREATOR */}
        {coachMode === "generator" && (
          <div className="flex-1 bg-white rounded-2xl border border-slate-205 shadow-sm flex flex-col p-5 gap-5">
            <div className="space-y-1">
              <span className="text-[10px] text-indigo-650 font-mono uppercase font-bold tracking-wider">Instant Playwright Script Creator</span>
              <h4 className="text-base font-bold text-slate-900 tracking-tight font-sans">Compile professional specifications on demand</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Describe your E2E validation sequence below. Gemini parses the framework's strict Page Object structure (<code className="text-[11px] font-mono font-semibold text-indigo-600 bg-slate-100 p-0.5 rounded">LoginPage</code>, <code className="text-[11px] font-mono font-semibold text-emerald-600 bg-slate-100 p-0.5 rounded">CartPage</code>, etc.) and exports compliant assertions instantly.
              </p>
            </div>

            {/* Textarea */}
            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono">Test script workflow description:</label>
              <textarea
                value={genPrompt}
                onChange={(e) => setGenPrompt(e.target.value)}
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed font-medium transition"
              />
              <div className="flex justify-end">
                <button
                  onClick={handleGenerateCode}
                  disabled={isCodeGenLoading || !genPrompt.trim()}
                  className="px-4 py-2.5 text-xs rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-1.5 transition-all shadow-sm shadow-indigo-600/20 active:scale-95 disabled:opacity-40"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{isCodeGenLoading ? "Generating Types..." : "Build TypeScript Spec File"}</span>
                </button>
              </div>
            </div>

            {/* Code output preview styled dark */}
            {generatedCodeResult && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="border border-slate-900 bg-slate-950 rounded-xl overflow-hidden flex-1 flex flex-col"
              >
                <div className="px-4 py-2.5 border-b border-slate-900 bg-slate-900 flex items-center justify-between text-[11px] font-mono text-slate-500 select-none">
                  <span>Generated Spec: tests/e2e/customSpec.spec.ts</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedCodeResult);
                      alert("Copied code to clipboard!");
                    }}
                    className="text-indigo-400 hover:text-indigo-300 font-bold"
                  >
                    Copy File Contents
                  </button>
                </div>
                <div className="overflow-auto max-h-56 p-4 font-mono text-xs text-slate-200 whitespace-pre bg-black/40 leading-relaxed select-text">
                  {generatedCodeResult}
                </div>
              </motion.div>
            )}

            {isCodeGenLoading && (
              <div className="h-44 bg-slate-50 border border-slate-200 border-dashed rounded-xl flex flex-col items-center justify-center text-center p-6 animate-pulse select-none">
                <RotateCcw className="w-6 h-6 text-indigo-505 text-indigo-500 animate-spin mb-2" />
                <span className="text-xs text-slate-400 font-mono">Formulating page assertions...</span>
              </div>
            )}

          </div>
        )}

      </div>

    </div>
  );
}
