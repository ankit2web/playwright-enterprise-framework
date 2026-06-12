import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import fs from "fs";

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. AI functions will fall back to mock explanations.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // --- Real Mock API Endpoints for the Test Suite ---
  let usersDb = [
    { id: "10582", username: "alex_devops", email: "alex.d@enterprise.com", role: "DevOps Engineer" },
    { id: "10583", username: "sarah_sec_admin", email: "sarah.s@enterprise.com", role: "SecOps Principal" },
    { id: "10584", username: "john_sre", email: "john.sre@enterprise.com", role: "SRE Lead" }
  ];

  app.get("/api/v1/users", (req, res) => {
    res.status(200).json({ success: true, count: usersDb.length, data: usersDb });
  });

  app.post("/api/v1/users", (req, res) => {
    const { username, email, password } = req.body;
    const newUser = {
      id: String(Math.floor(Math.random() * 90000) + 10000),
      username: username || "anonymous_user",
      email: email || "anon@test.com",
      role: "Standard Tester"
    };
    usersDb.push(newUser);
    res.status(201).json({ success: true, message: "Staff provisioned successfully", user: newUser });
  });

  app.delete("/api/v1/users/:id", (req, res) => {
    const { id } = req.params;
    const initialLen = usersDb.length;
    usersDb = usersDb.filter(u => u.id !== id);
    if (usersDb.length < initialLen) {
      res.status(200).json({ success: true, message: `Staff user ${id} de-provisioned successfully` });
    } else {
      res.status(404).json({ success: false, message: `User with id ${id} not found` });
    }
  });

  app.get("/api/v1/products", (req, res) => {
    const products = [
      { id: "prod-001", name: "Enterprise Security Gateway", price: 299.99, category: "Networking" },
      { id: "prod-002", name: "Cloud Observability Agent", price: 49.00, category: "DevOps" },
      { id: "prod-003", name: "Kubernetes Backup Vault", price: 125.50, category: "Storage" }
    ];
    res.status(200).json({ success: true, data: products });
  });

  // --- AI Interview Coach ---
  app.post("/api/gemini/coach", async (req, res) => {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array" });
    }

    try {
      const isMock = !process.env.GEMINI_API_KEY;
      if (isMock) {
        // Mock fallback responses for interview prep
        const lastMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
        let responseText = "Excellent answer! As a Lead SDET, I really like how you highlighted that specific aspect. Let's delve deeper: how would you optimize execution speeds in a CI/CD workflow when running 500+ tests?";
        
        if (lastMsg.includes("parallel") || lastMsg.includes("time") || lastMsg.includes("speed")) {
          responseText = "Spot on! Parallel execution is indeed the primary way we collapse cycle times in enterprise suites. By setting `fullyParallel: true` in `playwright.config.ts`, we let Playwright run individual matches atomic-style across multiple worker threads. Now, let's explore high availability reporting: how does Allure report organize steps under failed cases?";
        } else if (lastMsg.includes("fixture") || lastMsg.includes("loginpage")) {
          responseText = "Wonderful. Creating custom fixtures via `test.extend` is extremely clean. It completely abstracts Page Object instantiation from individual test bodies, allowing tests like `test('login', async ({ loginPage }) => {})` instead of manual setups. Could you describe how you handle flaky tests using a retry strategy and trace files?";
        } else if (lastMsg.includes("allure") || lastMsg.includes("report")) {
          responseText = "Correct, Allure is excellent. By wrapping steps under custom wrappers (like `test.step`), it renders detailed status trees, embedded screenshots, and videos for failed runs. This makes triaging failures incredibly straightforward for developers in CI/CD. What major hurdles do you foresee when tests run in Docker containers compared to local runs?";
        }
        return res.json({ text: responseText, isMock: true });
      }

      const client = getGeminiClient();
      
      // Structure chat messages for SDK
      const systemInstruction = 
        "You are an elite, highly experienced Lead SDET, Test Automation Architect, and Technical Interviewer conducting a screen loop for a Senior Automation Engineer position. " +
        "You are examining the candidate on their Playwright, TypeScript, and Docker skills. " +
        "Keep the conversation extremely hyper-realistic, highly technical, and completely aligned with the requested framework directory ('playwright-enterprise-framework'). " +
        "Assess their answers critically but professionally. Provide constructive feedback, and then ask a challenging, high-value scenario-based follow-up question. " +
        "Keep your responses concise (under 150 words) to mimic a live interview panel.";

      // We'll map the messages from client format to GenAI format
      const promptText = messages[messages.length - 1]?.content || "Hello";
      const pastHistory = messages.slice(0, messages.length - 1).map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

      // Generate content
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          ...pastHistory.map((h: any) => ({
            role: h.role,
            parts: h.parts
          })),
          { role: 'user', parts: [{ text: promptText }] }
        ],
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text, isMock: false });
    } catch (err: any) {
      console.error("Gemini Coach Error:", err);
      res.status(500).json({ error: "Failed to generate AI Coach response: " + err.message });
    }
  });

  // --- AI Playwright Code Generator ---
  app.post("/api/gemini/code-gen", async (req, res) => {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    try {
      const isMock = !process.env.GEMINI_API_KEY;
      if (isMock) {
        // Return a mock beautiful Playwright test based on user description
        const mockCode = `import { test, expect } from '../../fixtures/baseFixture';\n\n` +
          `test.describe('E2E Dynamic Generated Scenario', () => {\n` +
          `  test('Execute matching user constraints: ${prompt.replace(/'/g, "\\'")}', async ({\n` +
          `    loginPage, homePage, productPage, cartPage\n` +
          `  }) => {\n` +
          `    // 1. Onboard login sequence\n` +
          `    await loginPage.navigate();\n` +
          `    await loginPage.login('qa_standard_user', 'UserPassword456!');\n\n` +
          `    // 2. Perform custom actions requested by user\n` +
          `    await test.step('Custom Flow: ${prompt}', async () => {\n` +
          `      await homePage.searchProduct('Enterprise Security Gateway');\n` +
          `      await productPage.selectProductByName('Enterprise Security Gateway');\n` +
          `      await productPage.addCurrentProductToCart();\n` +
          `      await productPage.navigateToCart();\n` +
          `    });\n\n` +
          `    // 3. Confirm items present & checkout\n` +
          `    await cartPage.assertProductInCart('Enterprise Security Gateway');\n` +
          `    await cartPage.proceedToCheckout();\n` +
          `    await cartPage.assertOrderSuccessful();\n` +
          `  });\n` +
          `});`;
        return res.json({ code: mockCode, isMock: true });
      }

      const client = getGeminiClient();
      const systemInstruction = 
        "You are an expert Test Automation Architect specialized in Microsoft Playwright and clean TypeScript patterns. " +
        "You will be given a natural language outline of a test scenario. Your job is to output ONLY a fully functional, complete, and production-ready Playwright spec file. " +
        "You MUST make use of our existing custom baseFixture: '../../fixtures/baseFixture' which provides loginPage, homePage, productPage, and cartPage. " +
        "Never use raw page.locator() calls in the spec. Make use of the Page Object assertions and actions already present in our POM. " +
        "Do NOT include markdown block markers (like ```typescript) in your output, just return the raw TypeScript code so it can be copied cleanly. " +
        "Do not include explanations, only write the pure TypeScript test code.";

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.2,
        }
      });

      res.json({ code: response.text, isMock: false });
    } catch (err: any) {
      console.error("Gemini Code-Gen Error:", err);
      res.status(500).json({ error: "Failed to generate AI code: " + err.message });
    }
  });

  // --- Health Endpoints and Vite Setup ---
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
