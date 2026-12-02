import type { ConsoleCopy } from "./components/orchestrator-console";
import type { PipelineCopy } from "./components/pipeline";

export const SITE_URL = "https://andres-listorti-2026.vercel.app";
export const NAME = "Andrés Antonio Listorti";

export type Locale = "en" | "es";
export const LOCALES: Locale[] = ["en", "es"];
export const localePath = (l: Locale) => (l === "en" ? "/" : "/es");

export const links = {
  upwork: "https://www.upwork.com/freelancers/~019cbbd63fe3a1e4b9",
  github: "https://github.com/andresListorti",
  linkedin: "https://www.linkedin.com/in/andres-listorti-177485240/",
  email: "andreslistorti@gmail.com",
  resume: "/Andres-Listorti-Resume-2026.pdf",
  whatsapp: "https://wa.me/5491125326630",
};

export type CaseStudy = {
  problem: string;
  approach: string;
  decisions: string[];
  outcome: string;
};

export type Project = {
  title: string;
  kind: string;
  year: string;
  summary: string;
  stack: string[];
  caseStudy?: CaseStudy;
  image?: string;
  imageRatio?: string;
  live?: string;
  code?: string;
  isPrivate?: boolean;
};

export type Review = {
  file: string;
  repo: string;
  repoUrl: string;
  lang: string;
  context: string;
  before: string;
  issues: string[];
  after: string;
  why: string;
};

// Code is language-neutral; only the prose around it is translated.
const code = {
  webhookBefore: `const sig = req.headers['x-signature'];
if (sig && !verifySignature(sig, reqId, paymentId)) {
  return res.status(400).end();
}
await applyPayment(paymentId);`,
  webhookAfter: `// Always verify: a missing header must fail
// exactly like a wrong one.
const sig = String(req.headers['x-signature'] ?? '');
const reqId = String(req.headers['x-request-id'] ?? '');
if (!verifyMercadoPagoSignature(sig, reqId, paymentId)) {
  return res.status(400).json({ error: 'Invalid signature' });
}
// inside verify: HMAC-SHA256 + crypto.timingSafeEqual`,
  stockBefore: `const shoe = (await ref.get()).data();
const v = shoe.variants.find(
  (x) => x.size === size && x.color === color);
if (v.stock < qty) throw new Error('Out of stock');
v.stock -= qty;
await ref.update({ variants: shoe.variants });`,
  stockAfter: `await firestore.runTransaction(async (tx) => {
  const snap = await tx.get(ref);
  const variants = [...snap.data().variants];
  const i = variants.findIndex(
    (v) => v.size === size && v.color === color);
  if (i === -1) throw new VariantNotFound(shoeId);
  const available = variants[i].stock - (variants[i].reserved ?? 0);
  if (available < qty) throw new OutOfStock(shoeId);
  variants[i] = { ...variants[i],
    reserved: (variants[i].reserved ?? 0) + qty };
  tx.update(ref, { variants });
});`,
  springBefore: `@PostMapping
public ResponseEntity<ProductDTO> createProduct(
    @RequestBody ProductDTO productDTO) {
  return ResponseEntity.ok(productService.createProduct(productDTO));
}

@DeleteMapping("/{id}")
public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
  productService.deleteProduct(id);
  return ResponseEntity.noContent().build();
}`,
  springAfter: `// ProductDTO: @NotBlank String model; @NotBlank String brand;
@PostMapping
public ResponseEntity<ProductDTO> create(
    @Valid @RequestBody ProductDTO dto) {
  ProductDTO saved = productService.createProduct(dto);
  return ResponseEntity
      .created(URI.create("/api/products/" + saved.getId()))
      .body(saved);
}

@DeleteMapping("/{id}")
public ResponseEntity<Void> delete(@PathVariable Long id) {
  if (!productRepository.existsById(id)) {
    return ResponseEntity.notFound().build();
  }
  productService.deleteProduct(id);
  return ResponseEntity.noContent().build();
}`,
};

type Content = {
  meta: { title: string; description: string; ogLocale: string };
  nav: { href: string; label: string }[];
  ui: {
    contactMe: string;
    toTop: string;
    themeLabel: string;
    langSwitch: string;
    langSwitchLabel: string;
    sectionsLabel: string;
  };
  hero: {
    badge: string;
    role: string;
    lead: string;
    contact: string;
    email: string;
    resume: string;
    location: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    tiles: { label: string; value: string; sub?: string }[];
  };
  stats: { value: number; suffix: string; label: string }[];
  marquee: string[];
  graphLabels: string[];
  images: { law: string; orchestration: string; portrait: string };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    cta: string;
    items: { name: string; body: string; deliverables: string[] }[];
  };
  console: ConsoleCopy;
  pipeline: PipelineCopy & { eyebrow: string; title: string; intro: string };
  lab: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { name: string; kind: string; body: string; stack: string[]; href?: string; linkLabel?: string }[];
  };
  reviews: {
    eyebrow: string;
    title: string;
    intro: string;
    context: string;
    before: string;
    issues: string;
    after: string;
    why: string;
    source: string;
    items: Review[];
  };
  law: {
    eyebrow: string;
    title: string;
    intro: string;
    points: { title: string; body: string }[];
    note: string;
  };
  work: {
    eyebrow: string;
    title: string;
    more: string;
    live: string;
    productSite: string;
    code: string;
    privateNote: string;
    screenshotAlt: string;
    labels: { problem: string; approach: string; decisions: string; outcome: string };
    featured: Project[];
    others: Project[];
  };
  experience: {
    eyebrow: string;
    title: string;
    educationLabel: string;
    items: { period: string; title: string; org: string; body: string }[];
    education: { title: string; org: string; period: string }[];
  };
  stack: { eyebrow: string; title: string; groups: { group: string; items: string[] }[] };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    resumeLabel: string;
    channels: { label: string; value: string; href: string }[];
  };
  footer: { built: string };
};

const stackItems = {
  front: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML / CSS"],
  back: ["Node.js", "Express", "Java", "Spring Boot", "JPA", "Python", "Socket.io"],
  data: ["Firestore", "Firebase Auth", "MySQL", "Mercado Pago", "Meta Graph API", "Resend", "Sentry"],
  ai: ["Claude Code", "GitHub Copilot", "OpenAI Codex", "Cursor", "Vercel AI SDK", "OpenAI / Gemini / Claude APIs"],
  tooling: ["Git & GitHub", "Vercel", "Vitest", "Postman", "Figma", "Jira / Scrum"],
};

const repos = {
  genio: "https://github.com/andresListorti/Genio26",
  java: "https://github.com/andresListorti/java-ecomm",
  harness: "https://github.com/andresListorti/harness",
  leadQualifier: "https://github.com/andresListorti/lead-qualifier-agent",
  viba: "https://github.com/andresListorti/viba-agency-web",
};

export const content: Record<Locale, Content> = {
  en: {
    meta: {
      title: `${NAME} — AI-Native Full Stack Engineer`,
      description:
        "AI-Native Full Stack Engineer in Buenos Aires. Websites, custom business apps, AI assistants and automations, built fast with the latest AI tools.",
      ogLocale: "en_US",
    },
    nav: [
      { href: "#process", label: "Process" },
      { href: "#lab", label: "AI work" },
      { href: "#services", label: "Services" },
      { href: "#work", label: "Projects" },
      { href: "#law", label: "AI + Law" },
      { href: "#about", label: "About" },
      { href: "#contact", label: "Contact" },
    ],
    ui: {
      contactMe: "Contact me",
      toTop: "back to top",
      themeLabel: "Toggle color theme",
      langSwitch: "ES",
      langSwitchLabel: "Ver en español",
      sectionsLabel: "Sections",
    },
    hero: {
      badge: "Open to remote roles and projects",
      role: "AI-native full stack engineer",
      lead: "I build websites, custom business apps and AI automations with the latest AI tools, so you get a working product in days or weeks, not months.",
      contact: "Contact me",
      email: "Email",
      resume: "Resume",
      location: "Buenos Aires · GMT-3",
    },
    about: {
      eyebrow: "About",
      title: "I build with AI. I own the result.",
      p1: "I build websites, custom apps and AI automations, working AI-native: agents like Claude Code and Codex write most of the code, and I direct them, review their work and answer for it, from the plan to the product running live. I've been building software since 2020, for businesses in any niche: stores, services, professionals and startups.",
      p2: "I started out as a business lawyer, and it shows in how I work: I scope carefully, think about what can go wrong and explain decisions clearly to people who aren't technical.",
      tiles: [
        { label: "Building", value: "Since 2020", sub: "AI-native · React & Next.js certs" },
        { label: "Law", value: "2010–2020", sub: "Business law · Universidad de Belgrano" },
        { label: "Languages", value: "English C1 · Spanish native" },
        { label: "Works with", value: "Next.js · Node · Python · Firebase" },
      ],
    },
    stats: [
      { value: 6, suffix: "+", label: "years building software" },
      { value: 3, suffix: "", label: "products running in production" },
      { value: 4, suffix: "", label: "AI coding agents in my daily loop" },
    ],
    marquee: ["Claude Code", "Next.js", "React", "Node.js", "TypeScript", "AI agents", "Python", "Firestore", "Mercado Pago", "MCP", "OpenCode", "Vercel", "Nano Banana", "Business law"],
    graphLabels: ["Claude Code", "Codex", "MCP", "OpenCode", "React", "Next.js", "Node.js", "Java", "Python", "Firestore", "Vercel", "Automations", "Business law", "AI governance"],
    images: {
      law: "Scales of justice drawn as a glowing knowledge graph, weighing legal papers against code",
      orchestration: "A developer at night directing floating AI agent terminals connected to one central node",
      portrait: "Portrait of Andrés Listorti",
    },
    services: {
      eyebrow: "Services",
      title: "What I can do for you.",
      intro: "For businesses in any niche, remote from Buenos Aires, in English or Spanish. Fixed price and clear delivery dates.",
      cta: "Start a project",
      items: [
        { name: "Websites & landing pages", body: "Fast, mobile-first sites that load quickly and rank: from a one-page landing to a full company site on your own domain.", deliverables: ["live in days, not months", "SEO and analytics ready", "WhatsApp and contact forms wired in"] },
        { name: "Custom business apps", body: "Apps shaped around how your business actually works: online stores, booking, pricing and stock tools, client portals and dashboards.", deliverables: ["login, database and admin panel", "payments with Mercado Pago or Stripe", "built for your niche"] },
        { name: "AI assistants & automations", body: "Chatbots and agents that answer clients, capture leads and draft content, with a human approval step where it matters.", deliverables: ["website, Instagram or WhatsApp", "Gemini, OpenAI or Claude", "human-in-the-loop by design"] },
        { name: "AI visuals & legal-aware delivery", body: "Product photos, social media assets and short promo videos made with AI, plus plain-language notes on data and terms of service, backed by a business law background.", deliverables: ["Nano Banana and Higgsfield visuals", "privacy-aware by default (GDPR / Ley 25.326)", "bilingual EN / ES"] },
      ],
    },
    console: {
      ariaLabel: "Animated example of how I orchestrate AI coding agents and review their output",
      title: "orchestrator.run",
      agentsLabel: "Agents",
      reviewLabel: "review",
      approved: "approved",
      returned: "returned",
      idle: "idle",
      working: "working",
      tasks: [
        { agent: "claude-code", task: "split the redesign into parallel tasks", log: ["wrote SPEC.md: 5 components, 1 owner each", "types first, no shared files"], verdict: "approved", note: "no two agents touch the same file" },
        { agent: "muse-spark", task: "build the hero orchestration console", log: ["created orchestrator-console.tsx", "added reduced-motion fallback"], verdict: "approved", note: "pauses when off-screen" },
        { agent: "codex", task: "mark order paid from webhook", log: ["reads x-signature header", "verifies only if header is present"], verdict: "returned", note: "a missing header must fail closed" },
        { agent: "codex", task: "fix: always verify the signature", log: ["HMAC-SHA256 + timingSafeEqual", "400 when header is missing"], verdict: "approved", note: "fails closed now" },
        { agent: "nemotron", task: "canvas neural field for the hero", log: ["≤ 90 nodes, links under 140px", "devicePixelRatio capped at 2"], verdict: "approved", note: "static frame for reduced motion" },
        { agent: "claude-code", task: "reserve stock during checkout", log: ["read + check + write in one transaction", "30-minute reservation"], verdict: "approved", note: "no overselling under concurrency" },
      ],
    },
    pipeline: {
      eyebrow: "How I work with AI",
      title: "I direct the agents. I sign off on the result.",
      intro: "AI writes most of the first draft. My job is to make the task impossible to misread, route it to the right model, and refuse anything I wouldn't put my name on.",
      progressLabel: "step",
      steps: [
        { name: "Brief", body: "Turn a request into a spec an agent can't misread: goal, constraints, files it may touch and what done looks like.", detail: ["SPEC.md + CLAUDE.md per project", "out-of-scope written down", "acceptance checks named up front"] },
        { name: "Plan", body: "Choose the architecture and split the work into pieces that can run in parallel without colliding.", detail: ["one owner per file", "interfaces and types first", "pick the model per task"] },
        { name: "Delegate", body: "Claude Code orchestrates. Implementation goes to the model that fits: Claude, Codex, or open models like Muse Spark and Nemotron through OpenCode.", detail: ["parallel agent sessions", "MCP tools: Vercel, Drive, image generation", "cheap models for boilerplate"] },
        { name: "Review", body: "Nothing ships unread. Agent output gets reviewed like a pull request: correctness, edge cases, security and readability.", detail: ["tsc + build + tests must pass", "auth, secrets, webhooks checked by hand", "returned with notes when it falls short"] },
        { name: "Ship", body: "Preview deploy per branch, checked in a real browser, then merged.", detail: ["Vercel preview on every push", "mobile + reduced-motion pass", "merge to main"] },
      ],
    },
    lab: {
      eyebrow: "Built with agents",
      title: "Recent AI work.",
      intro: "What I've shipped lately with AI agents in the loop, and how the work was split between them and me.",
      items: [
        { name: "This portfolio", kind: "Multi-agent build, 2026", body: "I wrote the design spec and split it by file. Claude Code orchestrated; the hero console and scroll sequence went to Muse Spark, the canvas field and code viewer to Nemotron, both through OpenCode over MCP. I reviewed, type-checked and built every file before merging.", stack: ["Claude Code", "OpenCode", "MCP", "Next.js", "Motion"], href: "https://github.com/andresListorti/Portfolio-2026", linkLabel: "Source" },
        { name: "Digital Assistant", kind: "AI agent SaaS, 2026", body: "An agent that drafts Instagram posts and images with Gemini, OpenAI or Claude, schedules them and handles the inbox, but never publishes without a human approval.", stack: ["LLM APIs", "Agents", "Node.js", "Meta Graph API"], href: "https://digitalassistant.com.ar", linkLabel: "Product site" },
        { name: "Agent workstation", kind: "Daily setup", body: "Claude Code as orchestrator, with MCP connectors for Vercel, Google Drive, image generation and a local ComfyUI, plus OpenCode to route routine tasks to open models and keep costs down.", stack: ["Claude Code", "MCP", "OpenCode", "ComfyUI"] },
      ],
    },
    reviews: {
      eyebrow: "Code review samples",
      title: "What I look for when I review code.",
      intro:
        "Review notes from my own projects. Snippets are shortened; the “before” is the naive version a first draft (or an AI assistant) tends to produce, the “after” is the pattern I ship or recommend.",
      context: "Context",
      before: "Before",
      issues: "Issues found",
      after: "After",
      why: "Why it matters",
      source: "Source",
      items: [
        {
          file: "webhook.controller.ts",
          repo: "Genio26",
          repoUrl: repos.genio,
          lang: "TypeScript · Express",
          context: "Mercado Pago payment notifications for an online store. The handler marks orders as paid.",
          before: code.webhookBefore,
          issues: [
            "Security: verification only runs when the header is present, so omitting x-signature bypasses it entirely.",
            "Security: a verifier that returns true when the secret is unset fails open if an env var is missing in production.",
            "Correctness: comparing signatures with === leaks timing information; use a constant-time comparison.",
          ],
          after: code.webhookAfter,
          why: "A webhook is an unauthenticated public endpoint that moves money-related state. The check has to be unconditional and fail closed, otherwise anyone who can send an HTTP request can mark an order as paid.",
        },
        {
          file: "shoe.service.ts",
          repo: "Genio26",
          repoUrl: repos.genio,
          lang: "TypeScript · Firestore",
          context: "Holding stock while a buyer completes payment, so two people can't buy the last pair.",
          before: code.stockBefore,
          issues: [
            "Race condition: read, check and write are separate operations, so two concurrent checkouts can both pass the check and oversell.",
            "Logic: it ignores units already held by other in-flight payments.",
            "Robustness: find() can return undefined, turning a bad request into a TypeError and a 500.",
          ],
          after: code.stockAfter,
          why: "The transaction makes the check and the write atomic, and Firestore retries it on contention. Reserving instead of decrementing means an abandoned checkout gives its units back when the 30-minute reservation expires.",
        },
        {
          file: "ProductController.java",
          repo: "java-ecomm",
          repoUrl: repos.java,
          lang: "Java · Spring Boot 3",
          context: "Self-review of an older REST API I wrote while learning Spring.",
          before: code.springBefore,
          issues: [
            "Validation: @RequestBody without @Valid, and no constraints on the DTO, so blank products are persisted.",
            "HTTP semantics: creating a resource returns 200 with no Location header instead of 201 Created.",
            "API contract: deleteById is a silent no-op for unknown ids in Spring Data 3, so DELETE returns 204 even when nothing existed.",
          ],
          after: code.springAfter,
          why: "Clients rely on status codes to tell a typo from a success. Validating at the edge keeps bad data out of the database, and 201 + Location lets callers find what they just created without guessing.",
        },
      ],
    },
    law: {
      eyebrow: "AI + Law",
      title: "Why a lawyer who codes is useful on AI projects.",
      intro:
        "Most AI risk isn't in the model; it's in what the product does with people's data and what it's allowed to do on their behalf. That's where my two careers overlap.",
      points: [
        {
          title: "Human in the loop, by design",
          body: "In Digital Assistant, nothing an LLM writes is published without an explicit human approval, and failed posts go back to review instead of being retried blindly. Accountability is a product decision, not a disclaimer.",
        },
        {
          title: "Data-protection-aware development",
          body: "I design with Argentina's Personal Data Protection Law (Ley 25.326) and GDPR basics in mind: collect only what's needed, know why each field exists, keep secrets and credentials out of repos, and make deletion possible.",
        },
        {
          title: "Contract and ToS literacy",
          body: "I read API terms, platform policies and client contracts the way I read code: what's promised, what's excluded, who carries the risk. That matters when a product depends on Meta, payment providers or model vendors.",
        },
        {
          title: "Governance you can explain",
          body: "Clients and compliance teams need to understand what an AI feature does. I document behavior, limits and failure modes in plain language, in English and Spanish.",
        },
      ],
      note: "I'm a lawyer by training, registered in Argentina but no longer in active practice, and not a certified privacy officer; for regulated work I collaborate with the client's legal team.",
    },
    work: {
      eyebrow: "Selected work",
      title: "Real products and open-source work.",
      more: "More projects",
      live: "Live",
      productSite: "Product site",
      code: "Code",
      privateNote: "Private code · demo on request",
      screenshotAlt: "screenshot of the live site",
      labels: { problem: "Problem", approach: "Approach", decisions: "Key decisions", outcome: "Outcome" },
      featured: [
        {
          title: "Zapatería Genaro",
          kind: "Full-stack e-commerce",
          year: "2026",
          summary: "Online store for an Argentine handmade footwear brand: catalog, cart, customer accounts, admin panel and in-site payments.",
          stack: ["Next.js", "React 19", "Express", "TypeScript", "Firestore", "Mercado Pago", "Vitest"],
          caseStudy: {
            problem:
              "The brand needed its own store instead of relying on marketplaces, with payments and stock that stay consistent under real traffic.",
            approach:
              "A Next.js front end and a separate Express / TypeScript API, both on Vercel, with Firestore and Firebase Auth. Mercado Pago Checkout Bricks keeps payment inside the site.",
            decisions: [
              "Signature-verified, idempotent webhooks: an order is fulfilled exactly once, whichever path confirms the payment first.",
              "Stock is reserved in a transaction for 30 minutes, and the payment link expires at the same moment.",
              "Underpaid payments are never fulfilled; PayPal was switched off because its sandbox mode allowed fake payments.",
              "Vitest + Testing Library, Sentry monitoring and transactional email via Resend.",
            ],
            outcome:
              "Catalog, accounts and admin panel are live. The Mercado Pago checkout works end to end in test mode (payment inside the site, stock reservation, automatic order confirmation); payments stay closed until the owner delivers the product photos and the store opens.",
          },
          image: "/projects/genaro-home.webp",
          live: "https://genarozapateria.vercel.app",
          code: repos.genio,
        },
        {
          title: "Digital Assistant",
          kind: "AI agent SaaS for Instagram",
          year: "2026",
          summary: "Multi-tenant web app that turns an idea into an approved, published Instagram post, plus metrics and inbox handling.",
          stack: ["AI agents", "LLM APIs", "React", "Node.js", "Express", "Firestore", "Meta Graph API"],
          caseStudy: {
            problem: "Small businesses want AI-generated content without losing control of what goes out under their name.",
            approach:
              "A React front end and a Node / Express API on Firestore. Each post is one document that moves through a state machine: queued → generated → approved or scheduled → publishing → published.",
            decisions: [
              "Pluggable LLM providers for copy and images (Gemini, OpenAI, Claude), plus a manual mode.",
              "Nothing is published through the Meta Graph API without an explicit human approval.",
              "Errors send a post back to review instead of losing it or retrying blindly.",
              "Workspaces, Google sign-in, monthly plans through Mercado Pago and an interface in Spanish, English and Portuguese.",
              "A circuit breaker answers instantly when the database quota runs out, so scheduled posts never hang on a timeout.",
            ],
            outcome:
              "In production at app.digitalassistant.com.ar, with review, calendar, comment and DM inboxes, and metrics. Approved by Meta App Review.",
          },
          image: "/projects/digital-home.webp",
          live: "https://digitalassistant.com.ar",
          isPrivate: true,
        },
        {
          title: "Encaralo",
          kind: "Legal-tech web app (Argentina)",
          year: "2026",
          summary: "Plain-language legal help for people in Argentina: guides, a final-severance calculator and document templates to fill in and download, with accounts and payments.",
          stack: ["Next.js 16", "React 19", "TypeScript", "Firebase", "Mercado Pago", "docx", "Vitest"],
          caseStudy: {
            problem:
              "Workers and consumers in Argentina often cannot afford a lawyer just to calculate what they are owed or write a telegram or a carta documento.",
            approach:
              "19 guides, a calculator for dismissal without cause, resignation and dismissal with cause under Law 27.802 (with credit updating by IPC + 3% or the BCRA passive rate), and 31 templates with fill-in fields, preview and Word download. Accounts, a free quota, a subscription and pay-per-document run on Firebase and Mercado Pago.",
            decisions: [
              "Every rule, cap and figure must cite an official source (Boletin Oficial, InfoLeg, BCRA, INDEC); the test suite fails if a template cites anything else.",
              "Templates are data, not screen code, and nothing is published until the owner approves it.",
              "Signature-verified, idempotent payment webhooks: a late notice never re-credits a refunded payment.",
              "Withdrawal-request flow and refunds from an admin panel with orders, users, metrics and prices.",
            ],
            outcome:
              "Live at encaralo.com.ar since November 3, 2026. I tested the whole purchase circuit in production with a real small payment (signed webhook credits the account, document downloads, withdrawal request, refund). An orientation tool, not legal advice.",
          },
          image: "/projects/encaralo-home.webp", imageRatio: "2 / 1",
          live: "https://encaralo.com.ar",
          isPrivate: true,
        },
        {
          title: "VIBA Agency",
          kind: "Marketing agency website",
          year: "2026",
          summary: "Full redesign of vibaagency.com for an Argentine marketing agency: monochrome, animated, with a brand-diagnostic lead funnel.",
          stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "GSAP", "Motion", "Lenis", "Zod"],
          caseStudy: {
            problem:
              "The agency's old site did not reflect its brand, and its mobile menu did not even work.",
            approach:
              "A black and bone-white design where color appears only in photography, a translation of the motto \"we feel what we do\". Animated home, 11 statically generated service pages with their own metadata and share images, and a 3-question diagnostic that recommends services and opens a prefilled WhatsApp message.",
            decisions: [
              "The contact API validates with Zod, filters spam with a honeypot, rate-limits and forwards to the Formspree the agency already uses: no database needed.",
              "SEO from day one: canonical URLs, sitemap, structured data (MarketingAgency, Service, BreadcrumbList) and share images.",
              "CSP, HSTS and clickjacking protection, plus reduced-motion support, skip link and ARIA states.",
              "A full-screen accessible mobile menu with focus handling.",
            ],
            outcome:
              "Delivered as a live Vercel build, ready to connect to the agency's own domain.",
          },
          image: "/projects/viba-home.webp",
          live: "https://viba-web-olive.vercel.app",
          code: repos.viba,
        },
        {
          title: "Harness",
          kind: "Open-source agent harness",
          year: "2026",
          summary: "A development loop where Claude Code plans and Codex implements, and tests, not the agents, decide when a task is done.",
          stack: ["Claude Code", "Codex", "TypeScript", "Node.js", "Vitest", "GitHub Actions"],
          caseStudy: {
            problem: "A single agent does not reliably catch its own mistakes.",
            approach:
              "One model family implements and a different one verifies. The orchestrator runs the tests itself instead of trusting the worker's report, one branch per task, merging to main only after it passes.",
            decisions: [
              "If the worker fails twice on the same task, the loop stops and asks a human.",
              "The worker sandbox has no network and cannot write to .git, so the orchestrator installs dependencies and owns every branch and commit.",
              "Two fixed-price plans keep costs predictable, with no per-token billing.",
              "A local, read-only dashboard shows the plan board, agents and run log.",
            ],
            outcome:
              "A to-do REST API built entirely through the loop: 10 of 10 tasks, 1 retry, 0 escalations to a human, 109 passing tests.",
          },
          image: "/projects/harness-home.webp", imageRatio: "2 / 1",
          code: repos.harness,
        },
        {
          title: "Lead Qualifier Agent",
          kind: "Backend portfolio project (demo data)",
          year: "2026",
          summary: "A FastAPI service that qualifies sales leads with an AI agent and serves them through an Auth0-protected API. Demo data only, not a production system.",
          stack: ["Python", "FastAPI", "MySQL", "Auth0", "GitHub Actions", "AWS SAM"],
          caseStudy: {
            problem: "Show a realistic backend stack end to end: API, database, authentication, CI and cloud packaging.",
            approach:
              "FastAPI with Pydantic v2 and SQLAlchemy on MySQL. The agent sits behind a provider interface: a deterministic fixture by default, and an optional free-tier Gemini provider, with one retry and a safe fallback.",
            decisions: [
              "Auth0 RS256 tokens validated against the JWKS with the algorithm pinned; missing or invalid token gives 401, missing permission 403, and auth that is not configured fails closed.",
              "Tests cover algorithm confusion, alg=none, wrong key, wrong audience and expired tokens.",
              "GitHub Actions runs lint, tests and migrations against a MySQL service container.",
              "AWS-ready (Lambda handler and SAM template, linted in CI) but not deployed, so it costs nothing.",
            ],
            outcome:
              "62 passing tests and a verified end-to-end call with a real Auth0 token. Built with Claude Code and Codex.",
          },
          image: "/projects/lead-qualifier-api.webp",
          code: repos.leadQualifier,
        },
      ],
      others: [
        {
          title: "Costs & Pricing App",
          kind: "Internal business tool",
          year: "2026",
          summary:
            "Installable PWA that replaced a footwear factory's pricing spreadsheet: per-article cost breakdowns, price levels, charts and Excel / PDF reports.",
          stack: ["PWA", "JavaScript", "Firebase", "Firestore"],
          isPrivate: true,
        },
        {
          title: "AI Chatbot",
          kind: "LLM chat interface",
          year: "2025",
          summary: "Streaming chat UI built with the Vercel AI SDK on top of OpenAI models, Next.js and TypeScript.",
          stack: ["Vercel AI SDK", "OpenAI", "Next.js", "TypeScript"],
          code: "https://github.com/andresListorti/React-Native-Chatbot",
        },
        {
          title: "Spring Boot REST API",
          kind: "Java back end",
          year: "2024",
          summary:
            "Layered e-commerce API (model / repository / service / controller) with full CRUD for users, customers, products and addresses.",
          stack: ["Java", "Spring Boot", "JPA", "H2"],
          code: repos.java,
        },
        {
          title: "Real-time Products API",
          kind: "Node.js back end",
          year: "2025",
          summary: "Express API for products and carts with a live product view pushed over Socket.io.",
          stack: ["Node.js", "Express", "Socket.io", "Handlebars"],
          code: "https://github.com/andresListorti/ecommerce-api",
        },
      ],
    },
    experience: {
      eyebrow: "Experience",
      title: "Two careers, one way of working.",
      educationLabel: "Education",
      items: [
        {
          period: "Jan 2024 — present",
          title: "Software Builder (freelance), AI-native",
          org: "Self-employed · Remote",
          body: "Digital products for small businesses, built AI-native: the Zapatería Genaro online store, Encaralo (legal-tech), Digital Assistant (an AI SaaS for Instagram), a redesign of the VIBA Agency website, a costs & pricing tool for a shoe factory, and Harness, an open-source Claude Code + Codex loop.",
        },
        {
          period: "Jan 2021 — Jun 2024",
          title: "Backend Developer (freelance)",
          org: "Independent · Remote",
          body: "Worked on Jira tickets for another developer. TypeScript, Node.js, React, Next.js, MongoDB/SQL and Python.",
        },
        {
          period: "2014 — Dec 2020",
          title: "Independent Business Lawyer",
          org: "Business, commercial & civil law",
          body: "Contracts, compliance and data protection (Ley 25.326 / GDPR) for companies, including banking clients. Where I learned rigorous reading, risk analysis and clear communication with non-technical clients.",
        },
        {
          period: "2010 — 2013",
          title: "Lawyer (employed)",
          org: "Estudio Silva Ortiz",
          body: "My first years in law, as an employed lawyer at a law firm.",
        },
      ],
      education: [
        { title: "Full Stack Development", org: "Coderhouse", period: "2020 — 2024" },
        { title: "Next.js — Intensive Career (cert.)", org: "Coderhouse", period: "2025" },
        { title: "React JS — Intensive Career (cert.)", org: "Coderhouse", period: "2024" },
        { title: "Algorithms in Python", org: "ITMaster Academy", period: "2022 — 2023" },
        { title: "Lawyer — Business Law", org: "Universidad de Belgrano", period: "2004 — 2009" },
      ],
    },
    stack: {
      eyebrow: "Stack",
      title: "Tools I've actually shipped with.",
      groups: [
        { group: "Front end", items: stackItems.front },
        { group: "Back end", items: stackItems.back },
        { group: "Data & services", items: stackItems.data },
        { group: "AI", items: stackItems.ai },
        { group: "Tooling", items: stackItems.tooling },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Hiring for a remote role, or have a project in mind?",
      body: "Pick whichever channel suits you. I answer in English or Spanish, usually within a day.",
      resumeLabel: "Download resume (PDF)",
      channels: [
        { label: "Email", value: "andreslistorti@gmail.com", href: "mailto:andreslistorti@gmail.com" },
        { label: "LinkedIn", value: "in/andres-listorti", href: links.linkedin },
        { label: "GitHub", value: "andresListorti", href: links.github },
        { label: "WhatsApp", value: "+54 9 11 2532-6630", href: links.whatsapp },
        { label: "Upwork", value: "For freelance projects", href: links.upwork },
      ],
    },
    footer: { built: "Orchestrated with Claude Code, built with Next.js, deployed on Vercel." },
  },

  es: {
    meta: {
      title: `${NAME} — Ingeniero Full Stack AI-Native`,
      description:
        "Ingeniero Full Stack AI-Native en Buenos Aires. Sitios web, apps a medida para tu negocio, asistentes y automatizaciones con IA, hechos rápido con las últimas herramientas.",
      ogLocale: "es_AR",
    },
    nav: [
      { href: "#process", label: "Proceso" },
      { href: "#lab", label: "IA" },
      { href: "#services", label: "Servicios" },
      { href: "#work", label: "Proyectos" },
      { href: "#law", label: "IA + Derecho" },
      { href: "#about", label: "Sobre mí" },
      { href: "#contact", label: "Contacto" },
    ],
    ui: {
      contactMe: "Contactame",
      toTop: "volver arriba",
      themeLabel: "Cambiar tema de color",
      langSwitch: "EN",
      langSwitchLabel: "View in English",
      sectionsLabel: "Secciones",
    },
    hero: {
      badge: "Disponible para puestos remotos y proyectos",
      role: "Ingeniero full stack AI-native",
      lead: "Construyo sitios web, apps a medida y automatizaciones con las últimas herramientas de IA, para que tengas tu producto funcionando en días o semanas, no meses.",
      contact: "Contactame",
      email: "Email",
      resume: "CV",
      location: "Buenos Aires · GMT-3",
    },
    about: {
      eyebrow: "Sobre mí",
      title: "Construyo con IA y me hago cargo del resultado.",
      p1: "Construyo sitios web, apps a medida y automatizaciones trabajando AI-native: agentes como Claude Code y Codex escriben la mayor parte del código, y yo los dirijo, reviso lo que hacen y respondo por el resultado, desde el plan hasta el producto funcionando. Desarrollo software desde 2020, para negocios de cualquier rubro: comercios, servicios, profesionales y startups.",
      p2: "Empecé como abogado de empresas, y se nota en cómo trabajo: defino bien el alcance, pienso en qué puede salir mal y explico las decisiones con claridad a quienes no son técnicos.",
      tiles: [
        { label: "Productos", value: "Desde 2020", sub: "AI-native · certificaciones React y Next.js" },
        { label: "Derecho", value: "2010–2020", sub: "Derecho empresarial · Universidad de Belgrano" },
        { label: "Idiomas", value: "Inglés C1 · Español nativo" },
        { label: "Trabajo con", value: "Next.js · Node · Python · Firebase" },
      ],
    },
    stats: [
      { value: 6, suffix: "+", label: "años desarrollando software" },
      { value: 3, suffix: "", label: "productos funcionando en producción" },
      { value: 4, suffix: "", label: "agentes de IA en mi flujo diario" },
    ],
    marquee: ["Claude Code", "Next.js", "React", "Node.js", "TypeScript", "Agentes de IA", "Python", "Firestore", "Mercado Pago", "MCP", "OpenCode", "Vercel", "Nano Banana", "Derecho empresarial"],
    graphLabels: ["Claude Code", "Codex", "MCP", "OpenCode", "React", "Next.js", "Node.js", "Java", "Python", "Firestore", "Vercel", "Automatizaciones", "Derecho", "Gobernanza IA"],
    images: {
      law: "Balanza de la justicia dibujada como un grafo luminoso, pesando papeles legales contra código",
      orchestration: "Un desarrollador de noche dirigiendo terminales de agentes de IA conectadas a un nodo central",
      portrait: "Retrato de Andrés Listorti",
    },
    services: {
      eyebrow: "Servicios",
      title: "Qué puedo hacer por vos.",
      intro: "Para negocios de cualquier rubro, remoto desde Buenos Aires, en español o inglés. Precio cerrado y fechas de entrega claras.",
      cta: "Empezar un proyecto",
      items: [
        { name: "Sitios web y landing pages", body: "Sitios rápidos, pensados para celular y listos para aparecer en Google: desde una landing de una página hasta la web completa de tu empresa con tu dominio.", deliverables: ["online en días, no meses", "SEO y analítica listos", "WhatsApp y formularios conectados"] },
        { name: "Apps a medida para tu negocio", body: "Apps adaptadas a cómo funciona tu negocio: tiendas online, turnos, herramientas de precios y stock, portales de clientes y tableros.", deliverables: ["login, base de datos y panel de administración", "pagos con Mercado Pago o Stripe", "pensadas para tu rubro"] },
        { name: "Asistentes y automatizaciones con IA", body: "Chatbots y agentes que responden a tus clientes, capturan consultas y preparan contenido, con aprobación humana donde importa.", deliverables: ["web, Instagram o WhatsApp", "Gemini, OpenAI o Claude", "humano en el circuito por diseño"] },
        { name: "Contenido visual con IA y mirada legal", body: "Fotos de producto, piezas para redes y videos cortos hechos con IA, más notas claras sobre datos y términos de servicio, con formación en derecho empresarial.", deliverables: ["visuales con Nano Banana y Higgsfield", "cuidado de datos personales (Ley 25.326 / GDPR)", "bilingüe ES / EN"] },
      ],
    },
    console: {
      ariaLabel: "Ejemplo animado de cómo orquesto agentes de IA y reviso lo que producen",
      title: "orchestrator.run",
      agentsLabel: "Agentes",
      reviewLabel: "revisión",
      approved: "aprobado",
      returned: "devuelto",
      idle: "libre",
      working: "trabajando",
      tasks: [
        { agent: "claude-code", task: "dividir el rediseño en tareas paralelas", log: ["escribió SPEC.md: 5 componentes, 1 dueño c/u", "tipos primero, sin archivos compartidos"], verdict: "approved", note: "ningún archivo lo tocan dos agentes" },
        { agent: "muse-spark", task: "construir la consola del hero", log: ["creó orchestrator-console.tsx", "agregó modo sin animación"], verdict: "approved", note: "se pausa fuera de pantalla" },
        { agent: "codex", task: "marcar orden pagada desde el webhook", log: ["lee el header x-signature", "verifica sólo si el header existe"], verdict: "returned", note: "sin header tiene que rechazar" },
        { agent: "codex", task: "fix: verificar siempre la firma", log: ["HMAC-SHA256 + timingSafeEqual", "400 si falta el header"], verdict: "approved", note: "ahora falla cerrado" },
        { agent: "nemotron", task: "red neuronal en canvas para el hero", log: ["≤ 90 nodos, enlaces < 140px", "devicePixelRatio limitado a 2"], verdict: "approved", note: "frame estático sin animación" },
        { agent: "claude-code", task: "reservar stock durante el checkout", log: ["leer + validar + escribir en una transacción", "reserva de 30 minutos"], verdict: "approved", note: "sin sobreventa con concurrencia" },
      ],
    },
    pipeline: {
      eyebrow: "Cómo trabajo con IA",
      title: "Yo dirijo a los agentes. Yo firmo el resultado.",
      intro: "La IA escribe la mayor parte del primer borrador. Mi trabajo es que la tarea no se pueda malinterpretar, mandarla al modelo indicado y rechazar todo lo que no firmaría con mi nombre.",
      progressLabel: "paso",
      steps: [
        { name: "Brief", body: "Convierto un pedido en una especificación que un agente no pueda malinterpretar: objetivo, restricciones, archivos que puede tocar y cuándo está terminado.", detail: ["SPEC.md + CLAUDE.md por proyecto", "lo que queda afuera, por escrito", "criterios de aceptación desde el inicio"] },
        { name: "Plan", body: "Elijo la arquitectura y divido el trabajo en partes que puedan correr en paralelo sin chocar.", detail: ["un dueño por archivo", "interfaces y tipos primero", "el modelo adecuado para cada tarea"] },
        { name: "Delegar", body: "Claude Code orquesta. La implementación va al modelo que corresponde: Claude, Codex o modelos abiertos como Muse Spark y Nemotron vía OpenCode.", detail: ["sesiones de agentes en paralelo", "herramientas MCP: Vercel, Drive, imágenes", "modelos baratos para lo repetitivo"] },
        { name: "Revisar", body: "Nada se publica sin leerlo. Reviso lo que producen los agentes como un pull request: que sea correcto, casos límite, seguridad y legibilidad.", detail: ["tsc + build + tests tienen que pasar", "auth, secretos y webhooks, a mano", "se devuelve con notas si no alcanza"] },
        { name: "Publicar", body: "Deploy de preview por rama, probado en un navegador real y después merge.", detail: ["preview de Vercel en cada push", "prueba en mobile y sin animaciones", "merge a main"] },
      ],
    },
    lab: {
      eyebrow: "Hecho con agentes",
      title: "Trabajo reciente con IA.",
      intro: "Lo último que publiqué con agentes de IA en el circuito, y cómo se repartió el trabajo entre ellos y yo.",
      items: [
        { name: "Este portfolio", kind: "Desarrollo multiagente, 2026", body: "Escribí la especificación de diseño y la dividí por archivo. Claude Code orquestó; la consola del hero y la secuencia de scroll fueron a Muse Spark, y el canvas y el visor de código a Nemotron, ambos vía OpenCode por MCP. Revisé, validé tipos y compilé cada archivo antes del merge.", stack: ["Claude Code", "OpenCode", "MCP", "Next.js", "Motion"], href: "https://github.com/andresListorti/Portfolio-2026", linkLabel: "Código" },
        { name: "Digital Assistant", kind: "SaaS con agentes de IA, 2026", body: "Un agente que redacta publicaciones e imágenes para Instagram con Gemini, OpenAI o Claude, las programa y atiende la bandeja, pero nunca publica sin aprobación humana.", stack: ["APIs de LLM", "Agentes", "Node.js", "Meta Graph API"], href: "https://digitalassistant.com.ar", linkLabel: "Sitio del producto" },
        { name: "Estación de agentes", kind: "Mi entorno diario", body: "Claude Code como orquestador, con conectores MCP para Vercel, Google Drive, generación de imágenes y un ComfyUI local, más OpenCode para mandar tareas rutinarias a modelos abiertos y bajar costos.", stack: ["Claude Code", "MCP", "OpenCode", "ComfyUI"] },
      ],
    },
    reviews: {
      eyebrow: "Ejemplos de code review",
      title: "Qué busco cuando reviso código.",
      intro:
        "Notas de revisión de mis propios proyectos. Los fragmentos están resumidos: el “antes” es la versión ingenua que suele salir en un primer borrador (o de un asistente de IA) y el “después” es el patrón que uso o recomiendo.",
      context: "Contexto",
      before: "Antes",
      issues: "Problemas encontrados",
      after: "Después",
      why: "Por qué importa",
      source: "Fuente",
      items: [
        {
          file: "webhook.controller.ts",
          repo: "Genio26",
          repoUrl: repos.genio,
          lang: "TypeScript · Express",
          context: "Notificaciones de pago de Mercado Pago para una tienda online. El handler marca los pedidos como pagados.",
          before: code.webhookBefore,
          issues: [
            "Seguridad: la verificación solo corre si el header está presente; omitir x-signature la saltea por completo.",
            "Seguridad: un verificador que devuelve true cuando falta el secreto queda abierto si en producción falta una variable de entorno.",
            "Corrección: comparar firmas con === filtra información de tiempos; hay que usar una comparación de tiempo constante.",
          ],
          after: code.webhookAfter,
          why: "Un webhook es un endpoint público sin autenticación que cambia estado ligado a dinero. La verificación tiene que ser incondicional y fallar cerrada; si no, cualquiera que pueda mandar un request HTTP puede marcar un pedido como pagado.",
        },
        {
          file: "shoe.service.ts",
          repo: "Genio26",
          repoUrl: repos.genio,
          lang: "TypeScript · Firestore",
          context: "Reservar stock mientras un comprador termina de pagar, para que dos personas no compren el último par.",
          before: code.stockBefore,
          issues: [
            "Condición de carrera: leer, validar y escribir son operaciones separadas; dos checkouts simultáneos pueden pasar la validación y sobrevender.",
            "Lógica: ignora las unidades ya reservadas por otros pagos en curso.",
            "Robustez: find() puede devolver undefined y convertir un request inválido en un TypeError y un 500.",
          ],
          after: code.stockAfter,
          why: "La transacción hace atómicas la validación y la escritura, y Firestore la reintenta si hay contención. Reservar en lugar de descontar hace que un checkout abandonado devuelva sus unidades cuando vence la reserva de 30 minutos.",
        },
        {
          file: "ProductController.java",
          repo: "java-ecomm",
          repoUrl: repos.java,
          lang: "Java · Spring Boot 3",
          context: "Autorrevisión de una API REST más antigua que escribí mientras aprendía Spring.",
          before: code.springBefore,
          issues: [
            "Validación: @RequestBody sin @Valid y sin restricciones en el DTO, así que se guardan productos vacíos.",
            "Semántica HTTP: crear un recurso devuelve 200 sin header Location en lugar de 201 Created.",
            "Contrato de la API: en Spring Data 3, deleteById no hace nada con ids inexistentes, así que DELETE devuelve 204 aunque no existiera nada.",
          ],
          after: code.springAfter,
          why: "Los clientes usan los códigos de estado para distinguir un error de tipeo de un éxito. Validar en la entrada deja los datos inválidos fuera de la base, y 201 + Location le dice a quien llama dónde está lo que acaba de crear.",
        },
      ],
    },
    law: {
      eyebrow: "IA + Derecho",
      title: "Por qué un abogado que programa suma en proyectos de IA.",
      intro:
        "La mayor parte del riesgo de la IA no está en el modelo, sino en qué hace el producto con los datos de las personas y qué puede hacer en su nombre. Ahí se cruzan mis dos carreras.",
      points: [
        {
          title: "Humano en el circuito, desde el diseño",
          body: "En Digital Assistant nada de lo que escribe un LLM se publica sin una aprobación humana explícita, y los posts con error vuelven a revisión en lugar de reintentarse a ciegas. La responsabilidad es una decisión de producto, no un aviso legal.",
        },
        {
          title: "Desarrollo que cuida los datos personales",
          body: "Diseño teniendo en cuenta la Ley 25.326 de Protección de Datos Personales y lo básico del GDPR: recolectar solo lo necesario, saber para qué existe cada campo, dejar secretos y credenciales fuera de los repositorios y permitir la eliminación de datos.",
        },
        {
          title: "Lectura de contratos y términos de servicio",
          body: "Leo los términos de las APIs, las políticas de las plataformas y los contratos con clientes como leo código: qué se promete, qué se excluye y quién asume el riesgo. Importa cuando un producto depende de Meta, de proveedores de pago o de proveedores de modelos.",
        },
        {
          title: "Gobernanza que se puede explicar",
          body: "Los clientes y los equipos de compliance necesitan entender qué hace una función de IA. Documento el comportamiento, los límites y las formas de falla en lenguaje claro, en inglés y en español.",
        },
      ],
      note: "Soy abogado matriculado en Argentina, hoy sin ejercicio activo, y no un oficial de privacidad certificado; en trabajos regulados colaboro con el equipo legal del cliente.",
    },
    work: {
      eyebrow: "Proyectos destacados",
      title: "Productos reales y trabajo open source.",
      more: "Más proyectos",
      live: "En vivo",
      productSite: "Sitio del producto",
      code: "Código",
      privateNote: "Código privado · demo a pedido",
      screenshotAlt: "captura del sitio en vivo",
      labels: { problem: "Problema", approach: "Enfoque", decisions: "Decisiones clave", outcome: "Resultado" },
      featured: [
        {
          title: "Zapatería Genaro",
          kind: "E-commerce full-stack",
          year: "2026",
          summary: "Tienda online para una marca argentina de calzado artesanal: catálogo, carrito, cuentas de clientes, panel de administración y pagos dentro del sitio.",
          stack: ["Next.js", "React 19", "Express", "TypeScript", "Firestore", "Mercado Pago", "Vitest"],
          caseStudy: {
            problem:
              "La marca necesitaba su propia tienda en lugar de depender de marketplaces, con pagos y stock que se mantengan consistentes con tráfico real.",
            approach:
              "Un front end en Next.js y una API separada en Express / TypeScript, ambos en Vercel, con Firestore y Firebase Auth. Mercado Pago Checkout Bricks mantiene el pago dentro del sitio.",
            decisions: [
              "Webhooks con firma verificada e idempotentes: un pedido se procesa una sola vez, sin importar qué camino confirma el pago primero.",
              "El stock se reserva en una transacción por 30 minutos y el link de pago vence en el mismo momento.",
              "Los pagos por un monto menor nunca se procesan; PayPal se apagó porque su modo sandbox permitía pagos falsos.",
              "Vitest + Testing Library, monitoreo con Sentry y emails transaccionales con Resend.",
            ],
            outcome:
              "Catálogo, cuentas y panel de administración en línea. El checkout de Mercado Pago funciona de punta a punta en modo prueba (pago dentro del sitio, reserva de stock, confirmación automática del pedido); los pagos siguen cerrados hasta que el dueño entregue las fotos de producto y se abra la tienda.",
          },
          image: "/projects/genaro-home.webp",
          live: "https://genarozapateria.vercel.app",
          code: repos.genio,
        },
        {
          title: "Digital Assistant",
          kind: "SaaS de agentes de IA para Instagram",
          year: "2026",
          summary: "App web multi-cliente que convierte una idea en un post de Instagram aprobado y publicado, con métricas y manejo de bandejas.",
          stack: ["Agentes de IA", "APIs de LLM", "React", "Node.js", "Express", "Firestore", "Meta Graph API"],
          caseStudy: {
            problem: "Las pymes quieren contenido generado con IA sin perder el control de lo que sale publicado con su nombre.",
            approach:
              "Un front end en React y una API en Node / Express sobre Firestore. Cada post es un documento que avanza por una máquina de estados: en cola → generado → aprobado o programado → publicando → publicado.",
            decisions: [
              "Proveedores de LLM intercambiables para textos e imágenes (Gemini, OpenAI, Claude), más un modo manual.",
              "Nada se publica a través de la Meta Graph API sin una aprobación humana explícita.",
              "Ante un error, el post vuelve a revisión en lugar de perderse o reintentarse a ciegas.",
              "Espacios de trabajo, ingreso con Google, planes mensuales con Mercado Pago e interfaz en español, inglés y portugués.",
              "Un cortocircuito responde al instante cuando se agota la cuota de la base de datos, así los posts programados no se cuelgan por timeout.",
            ],
            outcome:
              "En producción en app.digitalassistant.com.ar, con revisión, calendario, bandejas de comentarios y mensajes directos, y métricas. Aprobada por Meta App Review.",
          },
          image: "/projects/digital-home.webp",
          live: "https://digitalassistant.com.ar",
          isPrivate: true,
        },
        {
          title: "Encaralo",
          kind: "Web app legal-tech (Argentina)",
          year: "2026",
          summary: "Ayuda legal en lenguaje simple para personas en Argentina: guías, calculadora de liquidación final y modelos de documentos para completar y descargar, con cuentas y pagos.",
          stack: ["Next.js 16", "React 19", "TypeScript", "Firebase", "Mercado Pago", "docx", "Vitest"],
          caseStudy: {
            problem:
              "Trabajadores y consumidores en Argentina muchas veces no pueden pagar un abogado solo para calcular lo que les corresponde o redactar un telegrama o una carta documento.",
            approach:
              "19 guías, una calculadora de despido sin causa, renuncia y despido con causa según la Ley 27.802 (con actualización de créditos por IPC + 3% o tasa pasiva del BCRA) y 31 modelos con campos a completar, vista previa y descarga en Word. Cuentas, cupo gratuito, suscripción y pago por documento sobre Firebase y Mercado Pago.",
            decisions: [
              "Toda norma, tope o dato debe citar una fuente oficial (Boletín Oficial, InfoLeg, BCRA, INDEC); los tests fallan si un modelo cita otra cosa.",
              "Los modelos son datos, no código de pantalla, y nada se publica hasta que lo aprueba el titular.",
              "Webhooks de pago con firma verificada e idempotentes: un aviso tardío nunca vuelve a acreditar un pago devuelto.",
              "Flujo de arrepentimiento y devoluciones desde un panel de administración con pedidos, usuarios, métricas y precios.",
            ],
            outcome:
              "En línea en encaralo.com.ar desde el 3 de noviembre de 2026. Probé todo el circuito de compra en producción con un pago real chico (el webhook firmado acredita la cuenta, se descarga el documento, pedido de arrepentimiento, devolución). Es una herramienta orientativa, no asesoramiento legal.",
          },
          image: "/projects/encaralo-home.webp", imageRatio: "2 / 1",
          live: "https://encaralo.com.ar",
          isPrivate: true,
        },
        {
          title: "VIBA Agency",
          kind: "Sitio web de agencia de marketing",
          year: "2026",
          summary: "Rediseño completo de vibaagency.com para una agencia de marketing argentina: monocromo, animado, con un diagnóstico de marca que genera leads.",
          stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "GSAP", "Motion", "Lenis", "Zod"],
          caseStudy: {
            problem:
              "El sitio anterior de la agencia no reflejaba su marca y ni siquiera tenía un menú mobile que funcionara.",
            approach:
              "Un diseño en negro y blanco hueso donde el color aparece solo en la fotografía, como traducción del lema \"we feel what we do\". Home animada, 11 páginas de servicio generadas estáticamente con su propia metadata e imagen para compartir, y un diagnóstico de 3 preguntas que recomienda servicios y abre un mensaje de WhatsApp precargado.",
            decisions: [
              "La API de contacto valida con Zod, filtra spam con honeypot, limita envíos y reenvía al Formspree que la agencia ya usa: no hace falta base de datos.",
              "SEO desde el primer día: URLs canónicas, sitemap, datos estructurados (MarketingAgency, Service, BreadcrumbList) e imágenes para compartir.",
              "CSP, HSTS y protección contra clickjacking, más soporte de reduced-motion, skip link y estados ARIA.",
              "Menú mobile a pantalla completa y accesible, con manejo de foco.",
            ],
            outcome:
              "Entregado como sitio en vivo en Vercel, listo para conectar al dominio propio de la agencia.",
          },
          image: "/projects/viba-home.webp",
          live: "https://viba-web-olive.vercel.app",
          code: repos.viba,
        },
        {
          title: "Harness",
          kind: "Arnés de agentes open source",
          year: "2026",
          summary: "Un ciclo de desarrollo donde Claude Code planifica y Codex implementa, y los tests, no los agentes, deciden cuándo termina una tarea.",
          stack: ["Claude Code", "Codex", "TypeScript", "Node.js", "Vitest", "GitHub Actions"],
          caseStudy: {
            problem: "Un solo agente no detecta de forma confiable sus propios errores.",
            approach:
              "Una familia de modelos implementa y otra distinta verifica. El orquestador corre los tests él mismo en vez de confiar en el reporte del trabajador, una rama por tarea, y recién se mergea a main cuando pasa.",
            decisions: [
              "Si el trabajador falla dos veces en la misma tarea, el ciclo se detiene y pide a una persona.",
              "El sandbox del trabajador no tiene red ni puede escribir en .git, así que el orquestador instala dependencias y es dueño de cada rama y commit.",
              "Dos planes de precio fijo mantienen los costos predecibles, sin facturación por token.",
              "Un panel local de solo lectura muestra el tablero del plan, los agentes y el registro de ejecución.",
            ],
            outcome:
              "Una API REST de tareas construida enteramente con el ciclo: 10 de 10 tareas, 1 reintento, 0 escalamientos a una persona, 109 tests pasando.",
          },
          image: "/projects/harness-home.webp", imageRatio: "2 / 1",
          code: repos.harness,
        },
        {
          title: "Lead Qualifier Agent",
          kind: "Proyecto de portfolio backend (datos de demo)",
          year: "2026",
          summary: "Un servicio FastAPI que califica leads de ventas con un agente de IA y los expone mediante una API protegida con Auth0. Solo datos de demo, no es un sistema en producción.",
          stack: ["Python", "FastAPI", "MySQL", "Auth0", "GitHub Actions", "AWS SAM"],
          caseStudy: {
            problem: "Mostrar un stack backend realista de punta a punta: API, base de datos, autenticación, CI y empaquetado para la nube.",
            approach:
              "FastAPI con Pydantic v2 y SQLAlchemy sobre MySQL. El agente está detrás de una interfaz de proveedor: un fixture determinístico por defecto y un proveedor Gemini gratuito opcional, con un reintento y un resultado de respaldo seguro.",
            decisions: [
              "Tokens RS256 de Auth0 validados contra el JWKS con el algoritmo fijado; sin token o token inválido da 401, sin permiso 403, y si la autenticación no está configurada falla cerrado.",
              "Los tests cubren confusión de algoritmo, alg=none, clave equivocada, audiencia incorrecta y tokens vencidos.",
              "GitHub Actions corre lint, tests y migraciones contra un contenedor MySQL.",
              "Listo para AWS (handler de Lambda y plantilla SAM, validada en CI) pero sin desplegar, así que no cuesta nada.",
            ],
            outcome:
              "62 tests pasando y una llamada de punta a punta verificada con un token real de Auth0. Construido con Claude Code y Codex.",
          },
          image: "/projects/lead-qualifier-api.webp",
          code: repos.leadQualifier,
        },
      ],
      others: [
        {
          title: "App de Costos y Precios",
          kind: "Herramienta interna",
          year: "2026",
          summary:
            "PWA instalable que reemplazó la planilla de precios de una fábrica de calzado: desglose de costos por artículo, niveles de precio, gráficos y reportes en Excel / PDF.",
          stack: ["PWA", "JavaScript", "Firebase", "Firestore"],
          isPrivate: true,
        },
        {
          title: "Chatbot con IA",
          kind: "Interfaz de chat con LLM",
          year: "2025",
          summary: "Chat con respuestas en streaming hecho con Vercel AI SDK sobre modelos de OpenAI, Next.js y TypeScript.",
          stack: ["Vercel AI SDK", "OpenAI", "Next.js", "TypeScript"],
          code: "https://github.com/andresListorti/React-Native-Chatbot",
        },
        {
          title: "API REST con Spring Boot",
          kind: "Back end en Java",
          year: "2024",
          summary:
            "API de e-commerce en capas (modelo / repositorio / servicio / controlador) con CRUD completo de usuarios, clientes, productos y domicilios.",
          stack: ["Java", "Spring Boot", "JPA", "H2"],
          code: repos.java,
        },
        {
          title: "API de productos en tiempo real",
          kind: "Back end en Node.js",
          year: "2025",
          summary: "API en Express para productos y carritos, con una vista de productos que se actualiza en vivo por Socket.io.",
          stack: ["Node.js", "Express", "Socket.io", "Handlebars"],
          code: "https://github.com/andresListorti/ecommerce-api",
        },
      ],
    },
    experience: {
      eyebrow: "Experiencia",
      title: "Dos carreras, una misma forma de trabajar.",
      educationLabel: "Formación",
      items: [
        {
          period: "ene 2024 — hoy",
          title: "Creador de software AI-native (freelance)",
          org: "Independiente · Remoto",
          body: "Productos digitales para pymes, construidos AI-native: la tienda online de Zapatería Genaro, Encaralo (legal-tech), Digital Assistant (un SaaS de IA para Instagram), el rediseño del sitio de VIBA Agency, una herramienta de costos y precios para una fábrica de calzado y Harness, un ciclo open source de Claude Code + Codex.",
        },
        {
          period: "ene 2021 — jun 2024",
          title: "Desarrollador backend (freelance)",
          org: "Independiente · Remoto",
          body: "Trabajé en tickets de Jira para otro desarrollador. TypeScript, Node.js, React, Next.js, MongoDB/SQL y Python.",
        },
        {
          period: "2014 — dic 2020",
          title: "Abogado de empresas independiente",
          org: "Derecho empresarial, comercial y civil",
          body: "Contratos, compliance y protección de datos (Ley 25.326 / GDPR) para empresas, incluidos clientes bancarios. Ahí aprendí la lectura rigurosa, el análisis de riesgos y la comunicación clara con clientes no técnicos.",
        },
        {
          period: "2010 — 2013",
          title: "Abogado en relación de dependencia",
          org: "Estudio Silva Ortiz",
          body: "Mis primeros años en la abogacía, como abogado de un estudio jurídico.",
        },
      ],
      education: [
        { title: "Desarrollo Full Stack", org: "Coderhouse", period: "2020 — 2024" },
        { title: "Next.js — Carrera intensiva (cert.)", org: "Coderhouse", period: "2025" },
        { title: "React JS — Carrera intensiva (cert.)", org: "Coderhouse", period: "2024" },
        { title: "Algoritmos en Python", org: "ITMaster Academy", period: "2022 — 2023" },
        { title: "Abogado — Derecho Empresarial", org: "Universidad de Belgrano", period: "2004 — 2009" },
      ],
    },
    stack: {
      eyebrow: "Stack",
      title: "Herramientas con las que realmente publiqué productos.",
      groups: [
        { group: "Front end", items: stackItems.front },
        { group: "Back end", items: stackItems.back },
        { group: "Datos y servicios", items: stackItems.data },
        { group: "IA", items: stackItems.ai },
        { group: "Herramientas", items: stackItems.tooling },
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "¿Buscás sumar a alguien en remoto o tenés un proyecto en mente?",
      body: "Elegí el canal que te quede más cómodo. Respondo en español o inglés, normalmente en el día.",
      resumeLabel: "Descargar CV (PDF)",
      channels: [
        { label: "Email", value: "andreslistorti@gmail.com", href: "mailto:andreslistorti@gmail.com" },
        { label: "LinkedIn", value: "in/andres-listorti", href: links.linkedin },
        { label: "GitHub", value: "andresListorti", href: links.github },
        { label: "WhatsApp", value: "+54 9 11 2532-6630", href: links.whatsapp },
        { label: "Upwork", value: "Para proyectos freelance", href: links.upwork },
      ],
    },
    footer: { built: "Orquestado con Claude Code, hecho con Next.js, publicado en Vercel." },
  },
};
