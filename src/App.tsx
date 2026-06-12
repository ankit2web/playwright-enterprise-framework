import React, { useState, useEffect, useRef } from "react";
import { 
  Terminal, 
  Play, 
  FileCode, 
  Layout, 
  Sparkles, 
  Menu, 
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FRAMEWORK_FILES, FrameworkFile } from "./frameworkData";

// Modular UI Components
import { CodeExplorer } from "./components/CodeExplorer";
import { SuiteSimulator } from "./components/SuiteSimulator";
import { AllureReporter } from "./components/AllureReporter";
import { AICoach } from "./components/AICoach";

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<"explorer" | "runner" | "allure" | "coach">("explorer");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Explorer States
  const [selectedFile, setSelectedFile] = useState<FrameworkFile>(FRAMEWORK_FILES[0]);
  const [searchFileText, setSearchFileText] = useState("");
  const [copiedCodeFlag, setCopiedCodeFlag] = useState(false);
  
  // Runner Configuration States
  const [targetEnv, setTargetEnv] = useState<"QA" | "STAGE" | "PROD">("QA");
  const [targetBrowser, setTargetBrowser] = useState<"chromium" | "firefox" | "webkit">("chromium");
  const [targetTag, setTargetTag] = useState<"@smoke" | "@regression" | "@api" | "@e2e">("@smoke");
  
  // Simulated Runner Action States
  const [isRunning, setIsRunning] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [runnerLogs, setRunnerLogs] = useState<string[]>([]);
  const [testResultsSummary, setTestResultsSummary] = useState<{
    total: number;
    passed: number;
    failed: number;
    flaky: number;
    duration: string;
  } | null>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Allure Report Tab States
  const [allureFilter, setAllureFilter] = useState<"all" | "passed" | "failed" | "flaky">("all");
  const [showTraceModal, setShowTraceModal] = useState<string | null>(null);

  // AI Interview Coach / Code Gen States
  const [coachMode, setCoachMode] = useState<"interview" | "generator">("interview");
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ role: "assistant" | "user"; content: string }>>([
    {
      role: "assistant",
      content: "Hello! I am your Enterprise Playwright Specialist & Automation Architect. I am conducting your technical review today. Ask me about our custom Page Object Model, custom fixture architectures, multi-browser parallel setups, or flaky retries. Ready for your first interview scenario question?"
    }
  ]);
  const [isAILoading, setIsAILoading] = useState(false);
  const [genPrompt, setGenPrompt] = useState("A guest user logs in, searches for 'Observability Agent', clicks on it, adds to cart, and checkouts.");
  const [generatedCodeResult, setGeneratedCodeResult] = useState<string>("");
  const [isCodeGenLoading, setIsCodeGenLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto Scroll Terminal Logs
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [runnerLogs]);

  // Auto Scroll Chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, isAILoading]);

  // Filter files
  const filteredFiles = FRAMEWORK_FILES.filter(f => 
    f.name.toLowerCase().includes(searchFileText.toLowerCase()) ||
    f.category.toLowerCase().includes(searchFileText.toLowerCase())
  );

  const copyCodeToClipboard = () => {
    navigator.clipboard.writeText(selectedFile.code);
    setCopiedCodeFlag(true);
    setTimeout(() => setCopiedCodeFlag(false), 2000);
  };

  // Run suite simulation
  const handleStartSimulation = () => {
    setIsRunning(true);
    setTestResultsSummary(null);
    setProgressPercent(2);
    setRunnerLogs([
      `[LAUNCH] Initializing Playwright Enterprise Service...`,
      `[CONFIG] Detected run settings: Environment=${targetEnv}, Browser=${targetBrowser}, Selected Suite=${targetTag}`,
      `[CONFIG] Loaded environment variables from config/${targetEnv.toLowerCase()}.env file`,
      `[CONFIG] Detected fullyParallel: true. Spawning browser worker nodes...`
    ]);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setProgressPercent(Math.min(step * 10, 100));

      if (step === 1) {
        setRunnerLogs(prev => [
          ...prev,
          `[WORKERS] Spawned 4 core threads running target project: "${targetBrowser}"...`,
          `[ENV] Connecting headless browsers to endpoint: ${
            targetEnv === 'QA' ? 'https://qa-shop.example.com' : 
            targetEnv === 'STAGE' ? 'https://stage-shop.example.com' : 'https://shop.example.com'
          }`
        ]);
      } else if (step === 3) {
        if (targetTag === '@smoke' || targetTag === '@regression') {
          setRunnerLogs(prev => [
            ...prev,
            `[RUN] Executing: tests/ui/login.spec.ts -> "Successful Log In for user: qa_admin_user"`,
            `  ✔ loginPage.navigate() - Success [420ms]`,
            `  ✔ loginPage.login("qa_admin_user", "********") - Click successful [880ms]`,
            `  ✔ homePage.assertUserLoggedIn() - Profile Icon Visible [150ms]`,
            `  STATUS: PASS - "Successful Log In for user: qa_admin_user" ─── [1.45s]`
          ]);
        } else if (targetTag === '@api') {
          setRunnerLogs(prev => [
            ...prev,
            `[RUN] Executing: tests/api/users.spec.ts -> "GET users - Retrieve enterprise active staff"`,
            `  ✔ apiHelper.get("/api/v1/users") - Status [200 OK] in [120ms]`,
            `  ✔ expect(Array.isArray(body.data)).toBeTruthy() - Array validated [1ms]`,
            `  STATUS: PASS - "GET users" ─── [121ms]`
          ]);
        } else {
          setRunnerLogs(prev => [
            ...prev,
            `[RUN] Executing: tests/e2e/checkout.spec.ts -> "Complete check-out flow"`,
            `  ✔ loginPage.navigate() -> /login [310ms]`,
            `  ✔ loginPage.login("qa_standard_user", "********") -> Successful auth [790ms]`
          ]);
        }
      } else if (step === 5) {
        if (targetTag === '@smoke' || targetTag === '@regression') {
          setRunnerLogs(prev => [
            ...prev,
            `[RUN] Executing: tests/ui/login.spec.ts -> "Fail security checks with invalid credentials @smoke"`,
            `  ✔ loginPage.navigate() - Success [320ms]`,
            `  ✔ loginPage.login("invalid_corporate_user", "********") [640ms]`,
            `  ✔ loginPage.assertLoginError("Invalid credentials") - Visible [90ms]`,
            `  STATUS: PASS - "Fail security checks" ─── [1.05s]`
          ]);
        } else if (targetTag === '@api') {
          setRunnerLogs(prev => [
            ...prev,
            `[RUN] Executing: tests/api/users.spec.ts -> "POST user - Provision and onboard fake staff"`,
            `  ✔ apiHelper.post("/api/v1/users", { data: fakeUser }) - Status [201 Created] in [240ms]`,
            `  STATUS: PASS - "POST user" ─── [241ms]`
          ]);
        } else {
          setRunnerLogs(prev => [
            ...prev,
            `  ✔ homePage.searchProduct("Enterprise Security Gateway") -> Form submitted [450ms]`,
            `  ✔ productPage.selectProductByName("Enterprise Security Gateway") -> Card clicked [220ms]`,
            `  ✔ productPage.addCurrentProductToCart() -> Cart badge animated [180ms]`
          ]);
        }
      } else if (step === 7) {
        if (targetTag === '@regression') {
          setRunnerLogs(prev => [
            ...prev,
            `[RUN] Flaky failure triggered: tests/ui/login.spec.ts -> "Successful Log In for user: qa_guest_user"`,
            `  ✘ Expected loginPage.assertLoginSuccess but found network disconnect - FAILED [2.10s]`,
            `[RETRY] Retry #1 triggered. (Feature 6: Retry Strategy in Action)...`,
            `  ✔ Retrying connection sequence...`,
            `  ✔ loginPage.navigate() - Passed [510ms]`,
            `  ✔ loginPage.login("qa_guest_user", "********") - Success [900ms]`,
            `  STATUS: FLAKY_PASS (Passed on Retry #1) - "Successful Log In for user: qa_guest_user" ─── [3.51s]`
          ]);
        } else if (targetTag === '@api') {
          setRunnerLogs(prev => [
            ...prev,
            `[RUN] Executing: tests/api/users.spec.ts -> "DELETE user - Deprovision offboarded staff"`,
            `  ✔ apiHelper.delete("/api/v1/users/10582") - Status [200 OK] in [180ms]`,
            `  STATUS: PASS - "DELETE user" ─── [181ms]`
          ]);
        } else if (targetTag === '@e2e') {
          setRunnerLogs(prev => [
            ...prev,
            `  ✔ productPage.navigateToCart() -> Loaded /checkout/cart [290ms]`,
            `  ✔ cartPage.assertProductInCart("Enterprise Security Gateway") -> Present [80ms]`,
            `  ✔ cartPage.proceedToCheckout() -> Clicked checkout [300ms]`,
            `  ✔ cartPage.assertOrderSuccessful() -> Order Success Banner verified [120ms]`,
            `  ✔ homePage.logout() -> Safe session destruction [340ms]`,
            `  STATUS: PASS - "Complete check-out flow" ─── [3.51s]`
          ]);
        } else {
          setRunnerLogs(prev => [
            ...prev,
            `[REPORTER] Accumulating test results. Zero failures detected.`
          ]);
        }
      } else if (step === 9) {
        setRunnerLogs(prev => [
          ...prev,
          `[REPORTER] Generating Allure Report results inside allure-results/ directory...`,
          `[REPORT] Saving Trace recording logs [retain-on-failure] (0 failures detected, traces discarded)...`,
          `[REPORT] Run sequence completed.`
        ]);
      } else if (step === 10) {
        clearInterval(interval);
        setIsRunning(false);

        // Populate results summary based on tag
        let stats = { total: 4, passed: 4, failed: 0, flaky: 0, duration: "3.58s" };
        if (targetTag === "@regression") {
          stats = { total: 6, passed: 5, failed: 0, flaky: 1, duration: "7.15s" };
        } else if (targetTag === "@api") {
          stats = { total: 3, passed: 3, failed: 0, flaky: 0, duration: "0.54s" };
        } else if (targetTag === "@e2e") {
          stats = { total: 1, passed: 1, failed: 0, flaky: 0, duration: "3.51s" };
        }
        
        setTestResultsSummary(stats);
      }
    }, 600);
  };

  // Submit Chat message to Expert Coach via Server Endpoint
  const handleSendToCoach = async () => {
    if (!chatInput.trim()) return;
    const userMessage = chatInput.trim();
    setChatInput("");
    const newHistory = [...chatHistory, { role: "user" as const, content: userMessage }];
    setChatHistory(newHistory);
    setIsAILoading(true);

    try {
      const response = await fetch("/api/gemini/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newHistory })
      });
      const data = await response.json();
      setChatHistory(prev => [...prev, { role: "assistant", content: data.text }]);
    } catch (err) {
      console.error(err);
      setChatHistory(prev => [
        ...prev, 
        { 
          role: "assistant", 
          content: "Oops! My network server connection encountered a latency block. As an SDET lead, I recommend reviewing your network traces! What would you like to discuss next about Playwright configurations?" 
        }
      ]);
    } finally {
      setIsAILoading(false);
    }
  };

  // Generate Playwright TS Spec from natural language described scenario via Server Endpoint
  const handleGenerateCode = async () => {
    if (!genPrompt.trim()) return;
    setIsCodeGenLoading(true);
    setGeneratedCodeResult("");

    try {
      const response = await fetch("/api/gemini/code-gen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: genPrompt })
      });
      const data = await response.json();
      setGeneratedCodeResult(data.code);
    } catch (err) {
      console.error(err);
      setGeneratedCodeResult(
        `import { test } from '../../fixtures/baseFixture';\n\n` +
        `test('Check customized flow', async ({ loginPage, homePage, productPage, cartPage }) => {\n` +
        `  // Server connection missed. Here is a baseline Page Object E2E model:\n` +
        `  await loginPage.navigate();\n` +
        `  await loginPage.login('qa_standard_user', 'Secret123');\n` +
        `  // Actions for: ${genPrompt}\n` +
        `});`
      );
    } finally {
      setIsCodeGenLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-600 selection:text-white overflow-hidden">
      
      {/* Left Sidebar for Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-slate-900 text-slate-300 shrink-0 border-r border-slate-800">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center shadow-lg ring-2 ring-emerald-400/20">
              <span className="font-bold text-slate-950 text-sm">PW</span>
            </div>
            <div>
              <span className="font-semibold text-base tracking-tight text-white block">Enterprise FW</span>
              <span className="text-[10px] text-slate-500 font-mono block">Framework Hub</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto font-sans">
          <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 font-mono">Navigation</div>
          
          <button
            onClick={() => setActiveTab("explorer")}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "explorer"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/35"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <FileCode className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Project Files</span>
          </button>

          <button
            onClick={() => setActiveTab("runner")}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "runner"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/35"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Suite Simulator</span>
          </button>

          <button
            onClick={() => setActiveTab("allure")}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "allure"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/35"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <Layout className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Allure Reports</span>
          </button>

          <button
            onClick={() => setActiveTab("coach")}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "coach"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/35"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
            <span>AI SDET Coach</span>
          </button>
        </nav>

        {/* Pipeline status card */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/20">
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 shadow-inner">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1.5 font-mono">Pipeline Status</p>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isRunning ? "bg-amber-500 animate-pulse" : "bg-emerald-500 animate-pulse"}`}></div>
              <span className="text-xs text-slate-200">
                {isRunning ? "Simulating tests..." : "Regression Active"}
              </span>
            </div>
            <div className="mt-2 text-[9px] text-slate-500 font-mono">
              ubuntu-24.04-LTS node-22
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile menu backdrop */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-slate-950/60 z-50 lg:hidden backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-64 h-full bg-slate-900 text-slate-300 flex flex-col p-6 shadow-2xl relative"
            >
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-850 bg-slate-800 hover:bg-slate-700 text-white transition"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-8 mt-2">
                <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center">
                  <span className="font-bold text-slate-900 text-sm">PW</span>
                </div>
                <span className="font-semibold text-lg tracking-tight text-white block">Enterprise FW</span>
              </div>

              <nav className="flex-1 space-y-2">
                <button
                  onClick={() => { setActiveTab("explorer"); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "explorer" ? "bg-indigo-600 text-white shadow-lg" : "hover:bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  <FileCode className="w-5 h-5 text-indigo-400 shrink-0" />
                  <span>Project Files</span>
                </button>

                <button
                  onClick={() => { setActiveTab("runner"); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "runner" ? "bg-indigo-600 text-white shadow-lg" : "hover:bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  <Terminal className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Suite Simulator</span>
                </button>

                <button
                  onClick={() => { setActiveTab("allure"); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "allure" ? "bg-indigo-600 text-white shadow-lg" : "hover:bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  <Layout className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>Allure Reports</span>
                </button>

                <button
                  onClick={() => { setActiveTab("coach"); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === "coach" ? "bg-indigo-600 text-white shadow-lg" : "hover:bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  <Sparkles className="w-5 h-5 text-purple-400 shrink-0" />
                  <span>AI SDET Coach</span>
                </button>
              </nav>

              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 mt-auto">
                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mb-1.5 font-mono">Pipeline Status</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-xs text-white">Staging Ready (QA)</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Right Area Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-8 shrink-0 select-none">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 font-sans hidden sm:block">
              {activeTab === "explorer" && "Workspace Files & POM Architecture"}
              {activeTab === "runner" && "Playwright Suite Simulator"}
              {activeTab === "allure" && "Allure Reporting & Metrics"}
              {activeTab === "coach" && "AI Automation Coach & Code Gen"}
            </h2>
            <h2 className="text-base font-bold tracking-tight text-slate-900 font-sans sm:hidden">
              PW Enterprise
            </h2>
            <div className="hidden md:flex gap-1.5">
              <span className="bg-indigo-50 text-indigo-750 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-100">
                UI & REST API
              </span>
              <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded border border-slate-205">
                SHA: d7f2a1
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-2 text-sm text-slate-500 font-mono">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              <span>Parallel Workers: 4</span>
            </div>
            {activeTab !== "runner" && (
              <button 
                onClick={() => {
                  setActiveTab("runner");
                  handleStartSimulation();
                }}
                className="bg-slate-900 text-white px-3.5 py-1.5 md:px-4 md:py-2 rounded-xl text-xs sm:text-sm font-semibold hover:bg-slate-805 transition-colors shadow-sm active:scale-95 inline-flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Trigger CI Run</span>
              </button>
            )}
          </div>
        </header>

        {/* Global Statistics Cards Row */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-6 pt-6 md:px-8 shrink-0">
          
          <div className="bg-white p-4 rounded-xl border border-slate-205 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1 font-mono">Total Suite Tests</p>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900">14 Scenarios</h3>
            </div>
            <div className="mt-3.5 w-full bg-slate-100 h-1 rounded-full overflow-hidden">
              <div className="bg-indigo-600 h-full rounded-full" style={{ width: "100%" }}></div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-205 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1 font-mono">Execution Success</p>
              <h3 className="text-2xl font-bold tracking-tight text-emerald-600">
                {testResultsSummary ? `${Math.round(((testResultsSummary.passed - testResultsSummary.failed) / testResultsSummary.total) * 100)}%` : "100% Passed"}
              </h3>
            </div>
            <div className="mt-3.5 w-full bg-slate-100 h-1 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: "100%" }}></div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-205 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1 font-mono">Avg Suite Speed</p>
              <h3 className="text-2xl font-bold tracking-tight text-indigo-650 text-indigo-600">
                {testResultsSummary ? testResultsSummary.duration : "4.12s"}
              </h3>
            </div>
            <div className="mt-3.5 w-full bg-slate-100 h-1 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full rounded-full" style={{ width: "45%" }}></div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-205 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1 font-mono">Flaky Errors Tamed</p>
              <h3 className="text-2xl font-bold tracking-tight text-amber-500">
                {testResultsSummary ? testResultsSummary.flaky : "1 Scenario"}
              </h3>
            </div>
            <div className="mt-3.5 w-full bg-slate-100 h-1 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-full rounded-full" style={{ width: "15%" }}></div>
            </div>
          </div>

        </section>

        {/* Content Container */}
        <main className="flex-1 p-6 md:p-8">
          
          {/* TAB 1: CODE FILES */}
          {activeTab === "explorer" && (
            <CodeExplorer
              selectedFile={selectedFile}
              setSelectedFile={setSelectedFile}
              searchFileText={searchFileText}
              setSearchFileText={setSearchFileText}
              copiedCodeFlag={copiedCodeFlag}
              copyCodeToClipboard={copyCodeToClipboard}
              filteredFiles={filteredFiles}
            />
          )}

          {/* TAB 2: SIMULATOR */}
          {activeTab === "runner" && (
            <SuiteSimulator
              targetEnv={targetEnv}
              setTargetEnv={setTargetEnv}
              targetBrowser={targetBrowser}
              setTargetBrowser={setTargetBrowser}
              targetTag={targetTag}
              setTargetTag={setTargetTag}
              isRunning={isRunning}
              progressPercent={progressPercent}
              runnerLogs={runnerLogs}
              terminalEndRef={terminalEndRef}
              testResultsSummary={testResultsSummary}
              handleStartSimulation={handleStartSimulation}
            />
          )}

          {/* TAB 3: ALLURE */}
          {activeTab === "allure" && (
            <AllureReporter
              allureFilter={allureFilter}
              setAllureFilter={setAllureFilter}
              showTraceModal={showTraceModal}
              setShowTraceModal={setShowTraceModal}
            />
          )}

          {/* TAB 4: COACH */}
          {activeTab === "coach" && (
            <AICoach
              coachMode={coachMode}
              setCoachMode={setCoachMode}
              chatInput={chatInput}
              setChatInput={setChatInput}
              chatHistory={chatHistory}
              isAILoading={isAILoading}
              handleSendToCoach={handleSendToCoach}
              genPrompt={genPrompt}
              setGenPrompt={setGenPrompt}
              generatedCodeResult={generatedCodeResult}
              isCodeGenLoading={isCodeGenLoading}
              handleGenerateCode={handleGenerateCode}
              chatEndRef={chatEndRef}
            />
          )}

        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white px-6 py-4 text-center mt-auto font-sans text-xs text-slate-500 select-none">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© 2026 Enterprise Playwright Suite. Dedicated to professional-grade Quality Assurance.</p>
            <div className="flex gap-4">
              <span className="text-indigo-600 font-mono font-semibold">fullyParallel=true</span>
              <span className="text-emerald-600 font-mono font-semibold">Docker Context: Isolation parity</span>
            </div>
          </div>
        </footer>

      </div>

    </div>
  );
}
