import React from "react";
import { Settings, Play, Activity, ExternalLink, Terminal, Hourglass, CheckCircle, ShieldAlert, XCircle, Clock, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

interface SuiteSimulatorProps {
  targetEnv: "QA" | "STAGE" | "PROD";
  setTargetEnv: (env: "QA" | "STAGE" | "PROD") => void;
  targetBrowser: "chromium" | "firefox" | "webkit";
  setTargetBrowser: (browser: "chromium" | "firefox" | "webkit") => void;
  targetTag: "@smoke" | "@regression" | "@api" | "@e2e";
  setTargetTag: (tag: "@smoke" | "@regression" | "@api" | "@e2e") => void;
  isRunning: boolean;
  progressPercent: number;
  runnerLogs: string[];
  terminalEndRef: React.RefObject<HTMLDivElement | null>;
  testResultsSummary: {
    total: number;
    passed: number;
    failed: number;
    flaky: number;
    duration: string;
  } | null;
  handleStartSimulation: () => void;
}

export function SuiteSimulator({
  targetEnv,
  setTargetEnv,
  targetBrowser,
  setTargetBrowser,
  targetTag,
  setTargetTag,
  isRunning,
  progressPercent,
  runnerLogs,
  terminalEndRef,
  testResultsSummary,
  handleStartSimulation,
}: SuiteSimulatorProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
      {/* Parameters Panel */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        <div className="bg-white p-5 rounded-xl border border-slate-205 shadow-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
            <Settings className="w-4 h-4 text-indigo-600" />
            <span className="font-semibold text-sm text-slate-800">Runner Controls</span>
          </div>

          {/* Environment */}
          <div className="mb-4">
            <label className="block text-xs font-bold text-slate-500 mb-1.5 flex justify-between font-mono uppercase tracking-wider">
              <span>Target Run Environment</span>
              <span className="font-mono text-[10px] text-emerald-605 font-bold bg-emerald-50 px-1.5 rounded border border-emerald-100">
                ENV={targetEnv}
              </span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {["QA", "STAGE", "PROD"].map((env) => (
                <button
                  key={env}
                  onClick={() => !isRunning && setTargetEnv(env as any)}
                  disabled={isRunning}
                  className={`py-2 text-xs font-semibold rounded-xl border transition-all ${
                    targetEnv === env
                      ? "bg-slate-900 border-slate-800 text-white shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                  } ${isRunning ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {env}
                </button>
              ))}
            </div>
          </div>

          {/* Browser engine */}
          <div className="mb-4">
            <label className="block text-xs font-bold text-slate-500 mb-1.5 font-mono uppercase tracking-wider">Target Browser Engine</label>
            <div className="grid grid-cols-3 gap-2">
              {["chromium", "firefox", "webkit"].map((browser) => (
                <button
                  key={browser}
                  onClick={() => !isRunning && setTargetBrowser(browser as any)}
                  disabled={isRunning}
                  className={`py-2 text-xs font-semibold font-mono rounded-xl border transition-all ${
                    targetBrowser === browser
                      ? "bg-slate-900 border-slate-800 text-white shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-800 hover:bg-slate-100"
                  } ${isRunning ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {browser}
                </button>
              ))}
            </div>
          </div>

          {/* Filters (Tags) */}
          <div className="mb-5">
            <label className="block text-xs font-bold text-slate-500 mb-1.5 flex justify-between font-mono uppercase tracking-wider">
              <span>Suite Filter (Tags)</span>
              <span className="font-mono text-[10px] text-indigo-650 font-semibold bg-indigo-55 bg-indigo-50 border border-indigo-100 px-1.5 rounded">
                grep {targetTag}
              </span>
            </label>
            <div className="space-y-2">
              {[
                { tag: "@smoke", desc: "Critical UI validations & login checks" },
                { tag: "@regression", desc: "Full validation including authentication flakiness test" },
                { tag: "@api", desc: "Direct headless REST service tests" },
                { tag: "@e2e", desc: "Long integration checkout flow execution" },
              ].map((item) => (
                <button
                  key={item.tag}
                  onClick={() => !isRunning && setTargetTag(item.tag as any)}
                  disabled={isRunning}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
                    targetTag === item.tag
                      ? "bg-indigo-50 border-indigo-200 text-indigo-900 font-medium shadow-inner"
                      : "bg-white border-slate-205 text-slate-600 hover:text-slate-800 hover:bg-slate-50"
                  } ${isRunning ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <div className="text-xs">
                    <span className={`font-mono font-bold ${targetTag === item.tag ? "text-indigo-650" : "text-slate-500"}`}>
                      {item.tag}
                    </span>
                    <span className="block text-[10px] text-slate-500 mt-0.5 font-sans">{item.desc}</span>
                  </div>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    targetTag === item.tag ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-300 bg-slate-50"
                  }`}>
                    {targetTag === item.tag && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Run button */}
          <button
            onClick={handleStartSimulation}
            disabled={isRunning}
            className={`w-full py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-98 ${
              isRunning 
                ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed animate-pulse" 
                : "bg-slate-900 hover:bg-slate-800 text-white shadow-sm"
            }`}
          >
            <Play className="w-4 h-4 fill-current text-white shrink-0" />
            <span>{isRunning ? "Running Framework Suite..." : "Execute Framework Suite"}</span>
          </button>
        </div>

        {/* API endpoints */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-800">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-indigo-605 text-indigo-600" />
            <span className="text-xs font-bold text-slate-800 uppercase tracking-widest font-mono">Live Express API Service</span>
          </div>
          <p className="text-[11px] text-slate-505 text-slate-500 leading-relaxed mb-3">
            The backend expresses dynamic mock APIs that our API tests run assertion targets against. Query these direct API endpoints:
          </p>
          <div className="flex flex-col gap-2.5">
            <a
              href="/api/v1/users"
              target="_blank"
              className="flex items-center justify-between px-3 py-2 text-[10.5px] font-mono bg-slate-50 border border-slate-200 text-indigo-600 hover:text-indigo-750 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <span className="font-semibold">GET /api/v1/users</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
            <a
              href="/api/v1/products"
              target="_blank"
              className="flex items-center justify-between px-3 py-2 text-[10.5px] font-mono bg-slate-50 border border-slate-200 text-emerald-600 hover:text-emerald-750 hover:bg-emerald-50 rounded-xl transition-all"
            >
              <span className="font-semibold">GET /api/v1/products</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

      </div>

      {/* Terminal View Column */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        
        {/* Terminal Screen */}
        <div className="bg-slate-950 rounded-2xl border border-slate-900 shadow-xl flex flex-col h-[460px] relative overflow-hidden">
          
          <div className="px-4 py-3 border-b border-slate-900 bg-slate-900 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
              <span className="font-mono text-xs text-slate-500 ml-2">executor-thread-channel.sh</span>
            </div>
            
            {isRunning && (
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono bg-emerald-950/40 border border-emerald-900/35 px-2 py-0.5 rounded-md">
                <Hourglass className="w-3.5 h-3.5 animate-spin" />
                <span>Workers processing</span>
              </div>
            )}
          </div>

          {/* Progress Slider */}
          {isRunning && (
            <div className="w-full h-1 bg-slate-100 bg-slate-900 relative">
              <motion.div 
                className="absolute left-0 top-0 h-full bg-emerald-500"
                style={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          )}

          {/* Logs */}
          <div className="flex-1 overflow-y-auto p-5 font-mono text-[11px] text-slate-350 bg-black/40 leading-relaxed space-y-2 select-text">
            {runnerLogs.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-slate-500 text-center select-none">
                <Terminal className="w-10 h-10 text-slate-800 mb-3" />
                <p className="max-w-md text-xs">
                  Terminal shell connection ready. Choose target constraints, and run the <strong className="text-indigo-400 text-slate-450">Suite Spec</strong> above to capture worker operations inside this channel.
                </p>
              </div>
            ) : (
              runnerLogs.map((log, index) => {
                let color = "text-slate-300";
                if (log.startsWith("[LAUNCH]")) color = "text-indigo-400 font-semibold";
                if (log.startsWith("[CONFIG]")) color = "text-slate-500 font-medium";
                if (log.startsWith("[WORKERS]")) color = "text-purple-400";
                if (log.startsWith("[RETRY]")) color = "text-amber-400 font-semibold";
                if (log.includes("✔") || log.includes("Passed")) color = "text-emerald-400 font-medium";
                if (log.includes("✘") || log.startsWith("[RUN] Flaky")) color = "text-rose-400 font-bold";
                if (log.startsWith("[REPORTER]") || log.startsWith("[REPORT]")) color = "text-slate-450 text-slate-400 font-semibold";
                
                return (
                  <div key={index} className={`${color} border-l-2 pl-2 ${
                    log.includes("✔") ? "border-emerald-500/20" : 
                    log.includes("✘") ? "border-rose-500/20" : "border-slate-850"
                  }`}>
                    {log}
                  </div>
                );
              })
            )}
            <div ref={terminalEndRef} />
          </div>

        </div>

        {/* Results summary feedback */}
        {testResultsSummary && (
          <motion.div 
            initial={{ opacity: 0, y: 12 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 font-sans text-slate-900"
          >
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest font-mono">Run Complete Metrics</h4>
              <p className="text-xs text-slate-500">Allure regression outputs compiled inside localized temporary store:</p>
              
              <div className="flex flex-wrap items-center gap-4 mt-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-700">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Passed: <strong className="text-emerald-600 font-mono font-bold">{testResultsSummary.passed}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-700">
                  <ShieldAlert className="w-4 h-4 text-amber-500" />
                  <span>Flaky: <strong className="text-amber-600 font-mono font-bold">{testResultsSummary.flaky}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-700">
                  <XCircle className="w-4 h-4 text-rose-500" />
                  <span>Failed: <strong className="text-rose-600 font-mono font-bold">{testResultsSummary.failed}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-700">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>Duration: <strong className="font-mono text-slate-800 font-semibold">{testResultsSummary.duration}</strong></span>
                </div>
              </div>
            </div>

            <div className="p-3.5 bg-indigo-50/70 border border-indigo-100 rounded-xl space-y-1 max-w-sm">
              <div className="flex items-center gap-1.5 text-[10px] text-indigo-700 font-bold uppercase tracking-wider">
                <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                <span>Execution Benefit Highlight</span>
              </div>
              <div className="text-xs text-slate-800 font-bold">
                Parallel Performance Gain: <strong className="text-emerald-600">{testResultsSummary.duration}</strong>
              </div>
              <p className="text-[10px] text-slate-500 italic max-w-[280px]">
                Running matching scenarios sequentially without workers registers limits above 22 seconds on average.
              </p>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
