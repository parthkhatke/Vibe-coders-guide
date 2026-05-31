export type Severity = "CRITICAL" | "WARNING" | "HEADS UP";

export interface AwarenessItemData {
  id: string;
  title: string;
  severity: Severity;
  whatItIs: string;
  whyItMatters: string;
  howToFix: string;
  codeSnippet: string | null;
}

export interface Chapter {
  id: string;
  number: string;
  icon: string;
  title: string;
  tagline: string;
  intro: string;
  items: AwarenessItemData[];
}

export const chapters: Chapter[] = [
  {
    id: "security",
    number: "01",
    icon: "🔐",
    title: "Security",
    tagline: "The most boring topic until you get hacked.",
    intro:
      "Security is the #1 area AI gets wrong by omission. It will write functional code that opens your app up to attacks it never mentioned. Most vibe-coded apps fail basic security checks.",
    items: [
      {
        id: "hardcoded-api-keys",
        title: "Hardcoded API Keys in Frontend Code",
        severity: "CRITICAL",
        whatItIs:
          "API keys, secrets, or tokens written directly into JavaScript files that ship to the browser",
        whyItMatters:
          "Anyone who opens DevTools can steal your keys, rack up charges, or access your users' data",
        howToFix:
          "Move all secrets to environment variables. Never use `REACT_APP_` prefix for anything that should stay server-side. Use a backend proxy for sensitive API calls.",
        codeSnippet: null,
      },
      {
        id: "no-input-sanitization",
        title: "No Input Sanitization",
        severity: "CRITICAL",
        whatItIs:
          "Accepting user input and directly inserting it into your database queries, HTML, or shell commands without cleaning it first",
        whyItMatters:
          "Classic XSS and SQL injection attacks become trivial. One malicious user can wipe your database or steal sessions",
        howToFix:
          "Use parameterized queries (never string-concatenate SQL). Sanitize HTML output with DOMPurify. Validate and strip all user input server-side.",
        codeSnippet: null,
      },
      {
        id: "missing-auth-checks",
        title: "Missing Auth Checks on API Routes",
        severity: "CRITICAL",
        whatItIs:
          "Backend routes that perform sensitive actions without verifying who is making the request",
        whyItMatters:
          "Any user - or anyone on the internet - can call your API directly and access or destroy data",
        howToFix:
          "Add middleware that checks for a valid session/token on every protected route. Never trust the frontend to enforce access control.",
        codeSnippet: null,
      },
      {
        id: "cors-misconfiguration",
        title: "CORS Misconfiguration",
        severity: "WARNING",
        whatItIs:
          "Setting `Access-Control-Allow-Origin: *` on your backend, allowing any website to make authenticated requests to your API",
        whyItMatters:
          "A malicious site can silently make requests to your API on behalf of logged-in users",
        howToFix:
          "Explicitly whitelist only the domains that need access. Never use wildcard CORS in production.",
        codeSnippet: null,
      },
      {
        id: "env-files-committed",
        title: ".env Files Committed to Git",
        severity: "CRITICAL",
        whatItIs:
          "Your environment file containing secrets being pushed to a public or even private GitHub repository",
        whyItMatters:
          "GitHub history is permanent. Once leaked, rotate every single key immediately",
        howToFix:
          "Add `.env` to `.gitignore` before your first commit. Use `.env.example` with placeholder values. Check history with `git log` if unsure.",
        codeSnippet: null,
      },
      {
        id: "no-rate-limiting",
        title: "No Rate Limiting on APIs",
        severity: "WARNING",
        whatItIs:
          "Your API endpoints accept unlimited requests from any source with no throttling",
        whyItMatters:
          "You can be brute-forced, spammed, or hit with a surprise cloud bill overnight",
        howToFix:
          "Use a rate-limiting middleware (e.g. `express-rate-limit` for Node). Limit login attempts hard - max 5 per minute per IP.",
        codeSnippet: null,
      },
      {
        id: "plaintext-passwords",
        title: "Passwords Stored in Plain Text",
        severity: "CRITICAL",
        whatItIs:
          "User passwords saved to the database as-is, without hashing",
        whyItMatters:
          "A single database breach exposes every user's password - and since people reuse passwords, the damage spreads far beyond your app",
        howToFix:
          "Always hash with bcrypt, argon2, or scrypt. Never store or log plain text passwords anywhere.",
        codeSnippet: null,
      },
    ],
  },
  {
    id: "error-handling",
    number: "02",
    icon: "💥",
    title: "Error Handling",
    tagline: "Your app works until it doesn't. Then what?",
    intro:
      "AI writes the happy path beautifully. It almost never writes what happens when things go wrong. A real production app spends more time handling failure than success.",
    items: [
      {
        id: "no-try-catch-async",
        title: "No Try/Catch on Async Operations",
        severity: "WARNING",
        whatItIs:
          "Async functions and API calls with no error handling wrapped around them",
        whyItMatters:
          "An unhandled promise rejection can crash your Node process or leave your frontend broken silently",
        howToFix:
          "Wrap every `await` in a try/catch or use `.catch()`. At minimum, log the error and show the user something meaningful.",
        codeSnippet: null,
      },
      {
        id: "silent-failures",
        title: "Silent Failures",
        severity: "WARNING",
        whatItIs:
          "Errors are caught but nothing happens - no log, no user feedback, no fallback",
        whyItMatters:
          "You'll never know something broke. Users see a blank screen and leave",
        howToFix:
          "Always at minimum `console.error()` in development. In production, send errors to Sentry. Show users a friendly error message.",
        codeSnippet: null,
      },
      {
        id: "no-loading-error-states",
        title: "No Loading or Error States in UI",
        severity: "HEADS UP",
        whatItIs:
          "Fetching data without showing a loading spinner, and no error message if the fetch fails",
        whyItMatters:
          "Users see a blank UI and don't know if the app is broken, slow, or thinking",
        howToFix:
          "Every data fetch needs three states: loading, success, and error. Even \"Something went wrong. Try again.\" beats silence.",
        codeSnippet: null,
      },
      {
        id: "assuming-api-success",
        title: "Assuming API Calls Always Succeed",
        severity: "WARNING",
        whatItIs:
          "Code written as if the network is always available and APIs always return expected data",
        whyItMatters:
          "Networks fail. Third-party APIs go down. Rate limits get hit. Your app should survive all of these",
        howToFix:
          "Always check response status codes. Handle 4xx and 5xx explicitly. Have a fallback when external data is unavailable.",
        codeSnippet: null,
      },
      {
        id: "no-error-boundary",
        title: "No Global Error Boundary (React)",
        severity: "HEADS UP",
        whatItIs:
          "React apps without an ErrorBoundary component wrapping the app tree",
        whyItMatters:
          "A single JS error in any component crashes the entire app with a white screen",
        howToFix:
          "Add a top-level `<ErrorBoundary>` component. Show a recovery UI instead of a blank page.",
        codeSnippet: null,
      },
      {
        id: "form-no-validation-feedback",
        title: "Form Submissions Without Validation Feedback",
        severity: "HEADS UP",
        whatItIs:
          "Forms that fail silently or redirect without telling the user what went wrong",
        whyItMatters:
          "Users submit multiple times, give up, or think it worked when it didn't",
        howToFix:
          "Return actionable validation errors per field. Disable the submit button while processing. Confirm success explicitly.",
        codeSnippet: null,
      },
    ],
  },
  {
    id: "performance",
    number: "03",
    icon: "⚡",
    title: "Performance",
    tagline: "It works on your laptop. What about 1,000 users?",
    intro:
      "AI optimizes for correctness, not performance. It will fetch all 50,000 records if you ask it to display a list. It won't tell you that's a problem until your server bill arrives.",
    items: [
      {
        id: "no-pagination",
        title: "Fetching Everything Without Pagination",
        severity: "CRITICAL",
        whatItIs:
          "Loading entire database tables or collections into memory in a single query",
        whyItMatters:
          "Works fine with 10 rows. Crashes your server and takes 30 seconds with 10,000",
        howToFix:
          "Always paginate using LIMIT/OFFSET or cursor-based pagination. Never fetch unbounded datasets.",
        codeSnippet: null,
      },
      {
        id: "no-image-optimization",
        title: "No Image Optimization",
        severity: "WARNING",
        whatItIs:
          "Serving original, uncompressed images - often 3-10MB each",
        whyItMatters:
          "Slow page loads on mobile. Google penalizes slow pages in search rankings",
        howToFix:
          "Compress before uploading (Squoosh or imagemin). Use WebP format. Add `loading=\"lazy\"` to images below the fold.",
        codeSnippet: null,
      },
      {
        id: "no-caching-strategy",
        title: "No Caching Strategy",
        severity: "WARNING",
        whatItIs:
          "Every page load hits the database or API fresh, even for data that rarely changes",
        whyItMatters:
          "Unnecessary backend load, slower response times, higher costs",
        howToFix:
          "Cache frequently-read, rarely-changed data in Redis or at CDN level. Even a 60-second cache on static data cuts load significantly.",
        codeSnippet: null,
      },
      {
        id: "blocking-main-thread",
        title: "Blocking the Main Thread",
        severity: "HEADS UP",
        whatItIs:
          "Running heavy computations synchronously in the browser, freezing the UI",
        whyItMatters:
          "The page becomes unresponsive. Users think it crashed",
        howToFix:
          "Move heavy work to Web Workers. Break large loops into async chunks using `requestAnimationFrame` or `setTimeout`.",
        codeSnippet: null,
      },
      {
        id: "rerendering-everything",
        title: "Re-rendering Everything on Every State Change",
        severity: "HEADS UP",
        whatItIs:
          "Components that re-render their entire tree on every minor state update",
        whyItMatters:
          "Sluggish UI, dropped frames, bad experience on low-end devices",
        howToFix:
          "Use `React.memo`, `useMemo`, `useCallback` where appropriate. Keep state as local as possible.",
        codeSnippet: null,
      },
      {
        id: "no-cdn",
        title: "No CDN for Static Assets",
        severity: "WARNING",
        whatItIs:
          "Serving all static files from a single server in one region",
        whyItMatters:
          "Users in other countries get slow load times. Your server bears all the load",
        howToFix:
          "Use Cloudflare, Vercel Edge, or AWS CloudFront. Most modern hosting platforms include this automatically.",
        codeSnippet: null,
      },
      {
        id: "unindexed-queries",
        title: "Unindexed Database Queries",
        severity: "WARNING",
        whatItIs:
          "Querying database columns with no index, especially for filtering or sorting",
        whyItMatters:
          "A `WHERE email = ?` on an unindexed column does a full table scan - fine at 1,000 rows, broken at 1,000,000",
        howToFix:
          "Add indexes on columns you filter or sort by. Run `EXPLAIN` on slow queries.",
        codeSnippet: null,
      },
    ],
  },
  {
    id: "scalability",
    number: "04",
    icon: "🏗️",
    title: "Scalability & Code Quality",
    tagline: "The technical debt your AI left behind.",
    intro:
      "AI writes code to solve the immediate problem. It doesn't think about what happens in 6 months when your codebase is 10x larger and you have no idea how it works.",
    items: [
      {
        id: "everything-one-file",
        title: "Everything in One Giant File",
        severity: "WARNING",
        whatItIs:
          "Entire app logic - routes, components, database calls, utilities - jammed into a single file",
        whyItMatters:
          "Impossible to navigate, maintain, or debug as the app grows. Merge conflicts become nightmares",
        howToFix:
          "Separate concerns into folders: `/routes`, `/components`, `/services`, `/utils`. Even a basic structure saves enormous pain later.",
        codeSnippet: null,
      },
      {
        id: "no-env-separation",
        title: "No Environment Separation",
        severity: "WARNING",
        whatItIs:
          "Using the same database, API keys, and config for development and production",
        whyItMatters:
          "A bug you're debugging in dev can corrupt real user data. A test deletion hits production",
        howToFix:
          "Maintain separate `.env.development` and `.env.production`. Use separate databases per environment. Never test with production data.",
        codeSnippet: null,
      },
      {
        id: "hardcoded-urls-magic-numbers",
        title: "Hardcoded URLs and Magic Numbers",
        severity: "HEADS UP",
        whatItIs:
          "API URLs, numeric limits, and config values scattered inline throughout the code",
        whyItMatters:
          "Changing anything requires hunting the entire codebase. Easy to miss one and introduce bugs",
        howToFix:
          "Centralize all config into a `config.ts` or `.env`. Use named constants instead of bare numbers.",
        codeSnippet: null,
      },
      {
        id: "business-logic-in-ui",
        title: "Business Logic Mixed Into UI Components",
        severity: "WARNING",
        whatItIs:
          "Complex calculations and rules written directly inside React components",
        whyItMatters:
          "Untestable, duplicated, impossible to reuse. Changing a business rule means touching every component",
        howToFix:
          "Extract into pure utility functions or service classes. Components should only handle rendering.",
        codeSnippet: null,
      },
      {
        id: "no-production-logging",
        title: "No Logging in Production",
        severity: "WARNING",
        whatItIs:
          "Relying on `console.log` only, or no logging at all",
        whyItMatters:
          "When something breaks in production, you have no idea what happened or why",
        howToFix:
          "Use a structured logging library (`pino`, `winston`). Log errors, auth attempts, key user actions. Use log levels.",
        codeSnippet: null,
      },
      {
        id: "dependencies-never-audited",
        title: "Dependencies Never Audited",
        severity: "HEADS UP",
        whatItIs:
          "npm packages installed and never reviewed, updated, or checked for vulnerabilities",
        whyItMatters:
          "You may be shipping known security vulnerabilities without knowing",
        howToFix:
          "Run `npm audit` regularly. Use `npm audit fix`. Remove unused packages. Update on a schedule.",
        codeSnippet: null,
      },
      {
        id: "no-api-versioning",
        title: "No API Versioning",
        severity: "HEADS UP",
        whatItIs:
          "Building an API with no versioning strategy (e.g. no `/api/v1/`)",
        whyItMatters:
          "You'll need breaking changes eventually. Without versioning, every change breaks existing clients",
        howToFix:
          "Prefix all API routes with `/api/v1/` from day one. It costs nothing and saves enormous pain later.",
        codeSnippet: null,
      },
    ],
  },
  {
    id: "testing",
    number: "05",
    icon: "🧪",
    title: "Testing & Reliability",
    tagline: "You only tested the happy path. The real world is not happy.",
    intro:
      "AI will write tests if you ask. But it probably didn't. And when it did, it tested the obvious path - not the one that breaks at 3am on a Saturday.",
    items: [
      {
        id: "zero-tests",
        title: "Zero Tests Written",
        severity: "WARNING",
        whatItIs:
          "An entire codebase with no unit, integration, or end-to-end tests",
        whyItMatters:
          "Every change is a gamble. You can't refactor safely. Fixed bugs come back silently",
        howToFix:
          "Start with the most critical paths: auth, payments, data writes. Even 10 tests on core flows is better than zero.",
        codeSnippet: null,
      },
      {
        id: "only-happy-path",
        title: "Only Tested the Happy Path",
        severity: "WARNING",
        whatItIs:
          "Tests only cover successful scenarios - correct inputs, available services, expected responses",
        whyItMatters:
          "Production is made of edge cases: empty inputs, network failures, unexpected data formats",
        howToFix:
          "For every success test, write at least one failure test. Test empty inputs, invalid formats, expired tokens, and network errors.",
        codeSnippet: null,
      },
      {
        id: "never-tested-mobile",
        title: "Never Tested on Mobile",
        severity: "WARNING",
        whatItIs:
          "App developed and tested exclusively on a desktop browser at full width",
        whyItMatters:
          "Over 50% of web traffic is mobile. Broken mobile layouts lose real users immediately",
        howToFix:
          "Use Chrome DevTools device simulator while building. Test on at least one real iOS and one Android device before launch.",
        codeSnippet: null,
      },
      {
        id: "no-monitoring",
        title: "No Monitoring or Alerting",
        severity: "WARNING",
        whatItIs:
          "Running production with no visibility into errors, downtime, or performance degradation",
        whyItMatters:
          "You find out your app is down when a user tells you - not when it happens",
        howToFix:
          "Add Sentry for error monitoring and UptimeRobot for uptime. Set up alerts that notify you immediately.",
        codeSnippet: null,
      },
      {
        id: "manual-deployment",
        title: "Manual-Only Deployment",
        severity: "HEADS UP",
        whatItIs:
          "Deploying by SSHing into a server and running commands by hand",
        whyItMatters:
          "Human error causes outages. You can't ship consistently or roll back reliably",
        howToFix:
          "Set up a CI/CD pipeline. GitHub Actions + Vercel/Railway/Fly.io is free and takes under an hour.",
        codeSnippet: null,
      },
      {
        id: "no-rollback-plan",
        title: "No Rollback Plan",
        severity: "WARNING",
        whatItIs:
          "Deploying new versions with no way to quickly revert if something breaks",
        whyItMatters:
          "A bad deploy can take down your app for hours if you have to debug and re-deploy",
        howToFix:
          "Use platforms with instant rollbacks (Vercel, Netlify). Tag releases in Git. Know the rollback command before you ever need it.",
        codeSnippet: null,
      },
    ],
  },
  {
    id: "ux",
    number: "06",
    icon: "🎨",
    title: "UX Blindspots",
    tagline: "Your app is technically functional and humanly unusable.",
    intro:
      "AI builds interfaces that pass the functionality test. They rarely pass the human test. Real users get confused, make mistakes, and leave.",
    items: [
      {
        id: "no-empty-states",
        title: "No Empty States",
        severity: "HEADS UP",
        whatItIs:
          "Lists and data views that show nothing when there's no data - blank white space",
        whyItMatters:
          "New users see an empty screen and think the app is broken. First impressions determine retention",
        howToFix:
          "Design an empty state for every list or data view. Include a short message and a CTA. \"No tasks yet - create your first one\" beats a blank page.",
        codeSnippet: null,
      },
      {
        id: "no-destructive-confirmation",
        title: "No Confirmation for Destructive Actions",
        severity: "WARNING",
        whatItIs:
          "Delete buttons that execute immediately on click with no confirmation",
        whyItMatters:
          "Users click delete by accident. With no confirmation, data is gone permanently",
        howToFix:
          "Add a confirmation dialog for any action that can't be undone. State clearly what will be deleted.",
        codeSnippet: null,
      },
      {
        id: "accessibility-ignored",
        title: "Accessibility Completely Ignored",
        severity: "WARNING",
        whatItIs:
          "No semantic HTML, missing alt text, no keyboard navigation, poor color contrast",
        whyItMatters:
          "Excludes users with disabilities. Affects SEO. In some jurisdictions, it's a legal requirement",
        howToFix:
          "Use semantic tags (`<button>`, `<nav>`, `<main>`). Add `alt` text to all images. Test tab navigation. Check contrast ratios.",
        codeSnippet: null,
      },
      {
        id: "forms-no-validation-feedback-ux",
        title: "Forms With No Validation Feedback",
        severity: "WARNING",
        whatItIs:
          "Form fields that show a generic error or nothing when validation fails",
        whyItMatters:
          "Users don't know what to fix. They submit again, fail again, and give up",
        howToFix:
          "Show inline errors per field. Be specific: \"Email is invalid\" not \"Form error.\" Validate client-side and always server-side.",
        codeSnippet: null,
      },
      {
        id: "no-action-feedback",
        title: "No Feedback on User Actions",
        severity: "HEADS UP",
        whatItIs:
          "Buttons that do things without visual confirmation - no loading state, no success message",
        whyItMatters:
          "Users don't know if their action worked. They click multiple times. Data gets duplicated",
        howToFix:
          "Disable the button while processing. Show a spinner. Display a success message on completion.",
        codeSnippet: null,
      },
      {
        id: "mobile-layout-broken",
        title: "Mobile Layout Broken or Ignored",
        severity: "WARNING",
        whatItIs:
          "CSS that only works on desktop - overflow issues, tiny tap targets, text that doesn't wrap",
        whyItMatters:
          "More than half your users are on mobile. A broken mobile experience is a broken product",
        howToFix:
          "Build mobile-first. Use relative units (rem, %). Make tap targets at least 44px tall.",
        codeSnippet: null,
      },
      {
        id: "no-404-error-pages",
        title: "No 404 or Error Pages",
        severity: "HEADS UP",
        whatItIs:
          "Navigating to a broken route shows a blank page or raw server error",
        whyItMatters:
          "Users are confused and have no way back. It looks unprofessional and breaks trust instantly",
        howToFix:
          "Create a custom 404 with a clear message and a link home. Handle route errors gracefully in your router.",
        codeSnippet: null,
      },
    ],
  },
  {
    id: "deployment",
    number: "07",
    icon: "📦",
    title: "Deployment & Operations",
    tagline: "Shipping is not the finish line. It's where it starts.",
    intro:
      "Deploying the app is when the real risks begin. Most vibe-coded apps are shipped once and never touched again - until something breaks and there's no system to catch it.",
    items: [
      {
        id: "secrets-in-public-repos",
        title: "Secrets in Public Repositories",
        severity: "CRITICAL",
        whatItIs:
          "API keys, database URLs, or passwords committed to GitHub - even a \"private\" repo",
        whyItMatters:
          "Repo permissions change. Once a secret is in git history, treat it as compromised",
        howToFix:
          "Rotate any leaked credentials immediately. Use `git-secrets` or `truffleHog` to audit history. Set secrets in your deployment platform, never in code.",
        codeSnippet: null,
      },
      {
        id: "no-backup-strategy",
        title: "No Backup Strategy",
        severity: "CRITICAL",
        whatItIs:
          "Running a production database with no automated backups and no tested restore process",
        whyItMatters:
          "Data corruption, accidental deletions, and provider outages happen. Without backups, data is gone forever",
        howToFix:
          "Enable automated daily backups on your database provider. Periodically test that you can restore. Store backups separately from primary data.",
        codeSnippet: null,
      },
      {
        id: "http-not-https",
        title: "All Traffic on HTTP, Not HTTPS",
        severity: "CRITICAL",
        whatItIs:
          "Serving your app over unencrypted HTTP",
        whyItMatters:
          "Passwords and session tokens transmitted in plain text. Browsers show \"Not Secure\" warnings",
        howToFix:
          "Vercel, Netlify, and Railway provision HTTPS automatically. On a VPS, use Certbot for a free Let's Encrypt certificate.",
        codeSnippet: null,
      },
      {
        id: "no-dns-understanding",
        title: "No Domain or DNS Understanding",
        severity: "HEADS UP",
        whatItIs:
          "Connecting a domain without understanding what DNS records do or how TTL works",
        whyItMatters:
          "Misconfigured DNS causes downtime. Changes take time to propagate and you won't know why it's not working",
        howToFix:
          "Learn the difference between A, CNAME, and MX records. Set a low TTL (300s) before making changes. Test with `dig` or `nslookup`.",
        codeSnippet: null,
      },
      {
        id: "no-db-connection-limits",
        title: "No Database Connection Limits",
        severity: "WARNING",
        whatItIs:
          "App code that opens a new database connection per request without pooling",
        whyItMatters:
          "Under load, you'll exhaust your database's connection limit and crash",
        howToFix:
          "Use a connection pool (most ORMs do this by default - make sure it's configured). Set a max pool size for your plan.",
        codeSnippet: null,
      },
      {
        id: "ignoring-cost-controls",
        title: "Ignoring Cloud Cost Controls",
        severity: "WARNING",
        whatItIs:
          "Deploying to AWS/GCP/Azure without billing alerts or spending limits",
        whyItMatters:
          "A bug or traffic spike can result in thousands of dollars in surprise charges overnight",
        howToFix:
          "Set billing alerts at $10, $50, and $100 on day one. Know how to shut everything off quickly.",
        codeSnippet: null,
      },
      {
        id: "no-documentation",
        title: "No Documentation for Future You",
        severity: "HEADS UP",
        whatItIs:
          "An app with no README, no architecture notes, no explanation of how to run or deploy it",
        whyItMatters:
          "In 6 months you won't remember how this works. Nobody else will be able to help you either",
        howToFix:
          "Write a minimal README: what the app does, how to run it locally, env variables required, how to deploy. 30 minutes now saves hours later.",
        codeSnippet: null,
      },
    ],
  },
];
