import React from "react";
import { BarChart2, CheckCircle, RotateCcw, Play, Github, HelpCircle, Terminal, ShieldAlert, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AllureReporterProps {
  allureFilter: "all" | "passed" | "flaky" | "failed";
  setAllureFilter: (filter: "all" | "passed" | "flaky" | "failed") => void;
  showTraceModal: string | null;
  setShowTraceModal: (test: string | null) => void;
}

export function AllureReporter({
  allureFilter,
  setAllureFilter,
  showTraceModal,
  setShowTraceModal,
}: AllureReporterProps) {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Metrics overview widgets */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm">
          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Total Test Scenarios</div>
          <div className="text-3xl font-bold mt-1 text-slate-900 tracking-tight">14</div>
          <div className="text-[10px] text-slate-500 mt-2 flex items-center gap-1 font-medium">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>100% execute validation coverage</span>
          </div>
        </div>

        <div className="bg-white p-5 border border-slate-205 rounded-xl shadow-sm">
          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Regression Rate</div>
          <div className="text-3xl font-bold mt-1 text-emerald-600 tracking-tight">100%</div>
          <div className="w-full bg-slate-100 h-1.5 mt-3 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-[100%] rounded-full" />
          </div>
        </div>

        <div className="bg-white p-5 border border-slate-205 rounded-xl shadow-sm">
          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Flaky Errors Fixed</div>
          <div className="text-3xl font-bold mt-1 text-amber-500 tracking-tight">1</div>
          <div className="text-[10px] text-slate-500 mt-2 flex items-center gap-1 font-mono">
            <RotateCcw className="w-3.5 h-3.5 text-amber-500 animate-spin shrink-0" />
            <span>Auto 2 Retries configured</span>
          </div>
        </div>

        <div className="bg-white p-5 border border-slate-205 rounded-xl shadow-sm">
          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Regress Build Clock</div>
          <div className="text-3xl font-bold mt-1 text-indigo-600 tracking-tight font-mono">11.2s</div>
          <p className="text-[10px] text-slate-400 mt-2 font-medium">
            Workers optimize asset scaling
          </p>
        </div>

      </div>

      {/* Main section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Interactive Suite explorer table card */}
        <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-indigo-600" />
              <span className="font-semibold text-sm text-slate-800">Interactive Suite Explorer</span>
            </div>
            
            {/* Filter */}
            <div className="flex gap-1 p-0.5 bg-slate-100 rounded-xl border border-slate-200">
              <button 
                onClick={() => setAllureFilter("all")}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                  allureFilter === "all" ? "bg-white text-slate-900 shadow-sm font-semibold" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                All (14)
              </button>
              <button 
                onClick={() => setAllureFilter("passed")}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                  allureFilter === "passed" ? "bg-white text-emerald-600 shadow-sm font-semibold" : "text-slate-500 hover:text-emerald-605"
                }`}
              >
                Passed (13)
              </button>
              <button 
                onClick={() => setAllureFilter("flaky")}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                  allureFilter === "flaky" ? "bg-white text-amber-600 shadow-sm font-semibold" : "text-slate-500 hover:text-amber-605"
                }`}
              >
                Flaky (1)
              </button>
            </div>
          </div>

          <div className="divide-y divide-slate-105">
            {[
              {
                suite: "Authentication Suite",
                test: "Successful Log In for user: qa_admin_user",
                status: "passed",
                duration: "1.45s",
                tag: "@smoke @regression",
                desc: "Validates correct login page sequence using standard high priority parameters.",
                steps: ["Navigate to /login", "Fill username: qa_admin_user", "Fill password", "Click Submit", "Confirm Profile Icon Visible"]
              },
              {
                suite: "Authentication Suite",
                test: "Successful Log In for user: qa_guest_user",
                status: "flaky",
                duration: "3.51s",
                tag: "@regression",
                desc: "This scenario triggers local connection drops on live staging. Retry asserts success automatically.",
                hasTrace: true,
                steps: [
                  "Navigate to /login", 
                  "Attempt login - FAILED (Socket Reset)", 
                  "Launch Retry #1 (Feature 6: Retry Strategy)", 
                  "Navigate to /login - Passed", 
                  "Authenticate credentials - Success", 
                  "Confirm Profile Interface Loaded"
                ]
              },
              {
                suite: "Authentication Suite",
                test: "Fail security checks with invalid credentials",
                status: "passed",
                duration: "1.05s",
                tag: "@smoke",
                desc: "Submits wrong password and asserts invalid authentication messages.",
                steps: ["Navigate to /login", "Inject invalid user credentials", "Assert message 'Invalid credentials' displayed"]
              },
              {
                suite: "Enterprise Users REST API Endpoints",
                test: "GET users - Retrieve enterprise active staff",
                status: "passed",
                duration: "121ms",
                tag: "@regression @api",
                desc: "Executes programmatic headless GET users endpoint query.",
                steps: ["Instantiate API helper context", "Run GET /api/v1/users", "Assert status code is 200", "Evaluate body JSON format"]
              },
              {
                suite: "End-to-End Enterprise Commerce Scenario",
                test: "Complete check-out flow",
                status: "passed",
                duration: "3.51s",
                tag: "@regression @e2e",
                desc: "The core verification pipeline running all business steps chronologically.",
                steps: [
                  "Authenticate standard user session",
                  "Query search portal for Security Gateway",
                  "Drill to detail view & append to cart",
                  "Run checkout pipeline",
                  "Assert confirmation success message",
                  "De-authenticate session"
                ]
              }
            ].filter((t) => allureFilter === "all" || t.status === allureFilter).map((item, index) => (
              <div key={index} className="py-4 first:pt-0 last:pb-0 font-sans text-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-2">
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400 font-semibold font-mono uppercase tracking-wider">{item.suite}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-[9.5px] font-mono font-bold text-indigo-650 bg-indigo-50 border border-indigo-100 px-1.5 py-0.2 rounded">
                        {item.tag}
                      </span>
                    </div>
                    
                    <h5 className="text-sm font-semibold text-slate-900 leading-snug">
                      {item.test}
                    </h5>
                    <p className="text-[11.5px] text-slate-500 max-w-xl">{item.desc}</p>
                  </div>

                  <div className="flex sm:flex-col items-end gap-2 shrink-0">
                    <div className="flex items-center gap-1.5">
                      {item.status === 'passed' ? (
                        <span className="px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-650 border border-emerald-100 rounded font-mono flex items-center gap-1 shadow-sm">
                          <CheckCircle className="w-3 h-3" />
                          <span>Passed</span>
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-amber-50 text-amber-650 border border-amber-100 rounded font-mono flex items-center gap-1 shadow-sm">
                          <RotateCcw className="w-3 h-3 animate-spin text-amber-600 animate-spin" />
                          <span>Flaky Pass</span>
                        </span>
                      )}
                      <span className="text-xs text-slate-600 font-mono bg-slate-50 border border-slate-205 px-2 py-0.5 rounded-lg">
                        {item.duration}
                      </span>
                    </div>

                    {item.hasTrace && (
                      <button
                        onClick={() => setShowTraceModal(item.test)}
                        className="text-[10px] text-indigo-600 hover:text-indigo-755 font-bold flex items-center gap-1 mt-1 hover:underline active:scale-95 transition-all"
                      >
                        <Play className="w-2.5 h-2.5 fill-current" />
                        <span>Inspect trace log video</span>
                      </button>
                    )}
                  </div>

                </div>

                {/* Executed steps display */}
                <div className="mt-3 bg-slate-50 border border-slate-200 p-3.5 rounded-2xl max-w-2xl">
                  <span className="text-[8.5px] uppercase font-bold text-slate-400 tracking-wider font-mono">Trace execution Stream</span>
                  <div className="mt-2 space-y-1.5 font-mono text-[10px]">
                    {item.steps.map((st, sIx) => {
                      const isFailStep = st.includes("FAILED");
                      return (
                        <div key={sIx} className="flex items-start gap-2">
                          <span className={isFailStep ? "text-rose-500 font-bold" : "text-emerald-505 text-emerald-500 font-bold"}>
                            {isFailStep ? "✗" : "✓"}
                          </span>
                          <span className={isFailStep ? "text-rose-600 font-medium" : "text-slate-600"}>{st}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Right Info blocks */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* GitHub action widget */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Github className="w-4 h-4 text-slate-800" />
              <span className="font-semibold text-sm text-slate-800">GitHub Actions CI Pipeline</span>
            </div>

            <div className="space-y-3 font-sans text-slate-800">
              <div className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-500">CI Success State:</span>
                <span className="text-emerald-600 font-bold flex items-center gap-1 font-mono text-[10.5px]">
                  ● build-passed
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-500">Platform Host:</span>
                <span className="text-slate-700 font-mono font-semibold">ubuntu-latest</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-500">Parity Node:</span>
                <span className="text-slate-700 font-mono">playwright:v1.44</span>
              </div>
              
              <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-1.5 mt-3 text-[11px] leading-relaxed">
                <span className="text-indigo-600 font-extrabold uppercase tracking-widest text-[9px] block">Released Artifacts</span>
                <div className="text-slate-700 font-mono font-medium">allure-report.zip ── <span className="text-emerald-650 text-emerald-600 font-bold">2.4 MB</span></div>
                <p className="text-slate-505 text-slate-500">
                  CI handles complete programmatic docker environment mounting, captures automated failing screenshots, and deposits report bundles inside repository records.
                </p>
              </div>
            </div>
          </div>

          {/* Trace retain info explanation */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-indigo-600 font-semibold uppercase tracking-widest text-[10px] font-mono">
              <HelpCircle className="w-4 h-4" />
              <span>Traces Retain Strategy</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              By configuring <code className="text-indigo-600 font-semibold font-mono text-[11px] bg-slate-50 px-1 py-0.5 rounded border border-slate-150">trace: "on-first-retry"</code> and <code className="text-emerald-600 font-semibold font-mono text-[11px] bg-slate-50 px-1 py-0.5 rounded border border-slate-150">video: "retain-on-failure"</code>, zero computing overhead is loaded for optimal green test builds. Trace recordings execute strictly inside failed threads, reducing telemetry clutter.
            </p>
          </div>

        </div>

      </div>

      {/* DIALOG POPUP */}
      <AnimatePresence>
        {showTraceModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none"
          >
            <motion.div 
              initial={{ scale: 0.95 }} 
              animate={{ scale: 1 }} 
              exit={{ scale: 0.95 }} 
              className="bg-slate-900 text-white border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl font-sans"
            >
              
              <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/40 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-amber-500 font-mono uppercase font-bold tracking-wider">Flaky Trace Diagnostics</span>
                  <h4 className="text-sm font-semibold text-white mt-1">
                    {showTraceModal}
                  </h4>
                </div>
                <button
                  onClick={() => setShowTraceModal(null)}
                  className="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition flex items-center gap-1 border border-slate-700"
                >
                  <X className="w-3.5 h-3.5 shrink-0" />
                  <span>Close Tracer</span>
                </button>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 overflow-y-auto">
                <div className="md:col-span-7 space-y-3">
                  <span className="text-[10.5px] uppercase font-bold font-mono text-slate-400 tracking-wider block">Failed Action Recording (Retain-On-Failure)</span>
                  <div className="aspect-video bg-black rounded-xl border border-slate-800 relative overflow-hidden flex flex-col items-center justify-center text-center p-4">
                    <Terminal className="w-10 h-10 text-rose-505 text-rose-500 mb-2 animate-pulse" />
                    <div className="space-y-1">
                      <span className="text-xs text-rose-400 font-semibold font-mono">FAIL EXCEPTION THROWN</span>
                      <p className="text-[10px] text-slate-550 text-slate-400 max-w-xs font-mono leading-relaxed">
                        expect(locator).toBeVisible(): timeout exceeded. Socket handshakes dropped during secure staging authorization sequence.
                      </p>
                    </div>
                    
                    <div className="absolute bottom-0 left-0 w-full bg-slate-950/80 h-7 px-3 flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-slate-800/60">
                      <span>0:00</span>
                      <div className="w-full mx-3 bg-slate-800 h-1 rounded-full relative overflow-hidden">
                        <div className="absolute top-0 left-0 h-full bg-rose-500 w-[60%] animate-pulse" />
                      </div>
                      <span>0:03</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed select-text">
                    Playwright registers failed buffers natively. The original event was kept as video evidence to assist development engineers in resolving localized staging disruptions seamlessly.
                  </p>
                </div>

                <div className="md:col-span-5 space-y-4 select-text">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase font-bold font-mono text-slate-400 block tracking-wider">Trace Call stack</span>
                    
                    <div className="bg-black/40 p-4 border border-slate-800 rounded-xl font-mono text-[10px] leading-relaxed space-y-2 max-h-56 overflow-y-auto">
                      <div className="text-emerald-400">✓ page.goto("/login") ─── 410ms</div>
                      <div className="text-emerald-400">✓ page.fill("#username") ─── 80ms</div>
                      <div className="text-emerald-400">✓ page.fill("#password") ─── 60ms</div>
                      <div className="text-rose-400 font-semibold">✗ page.click("text=Submit") ─── TIMEOUT</div>
                      <div className="text-slate-500 pl-2 border-l border-slate-850">
                        -- Network Dropped (Socket exception) --
                      </div>
                      <div className="text-amber-400 mt-2 font-medium">-- AUTOMATIC RETRY #1 APPLIED --</div>
                      <div className="text-emerald-400">✓ page.goto("/login") ─── 510ms</div>
                      <div className="text-emerald-400">✓ page.fill("#username") ─── 90ms</div>
                      <div className="text-emerald-400">✓ page.fill("#password") ─── 70ms</div>
                      <div className="text-emerald-400">✓ page.click("text=Submit") ─── SUCCESS!</div>
                    </div>
                  </div>

                  <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                    <span className="text-[10.5px] text-indigo-400 uppercase font-semibold font-display tracking-widest block font-mono">Expert Review Answer Key</span>
                    <p className="text-[11px] text-slate-200 font-bold">
                      How do you defend flaky test architectures?
                    </p>
                    <p className="text-[10px] text-slate-400 italic leading-relaxed">
                      "We track transient inconsistencies using smart retries. By limiting traces and videos to failing iterations only, normal executions incur no overhead, keeping general runs exceptionally efficient."
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
