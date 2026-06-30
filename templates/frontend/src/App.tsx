import { sanitizeInput } from "./utils/sanitize";

const unsafeSnippet = `<script>alert("xss")</script><p>Hello <b>world</b></p>`;

export function App() {
  const safeSnippet = sanitizeInput(unsafeSnippet);

  return (
    <main className="app-shell">
      <h1>__PROJECT_NAME__</h1>
      <p className="description">
        Advanced minimal React + TypeScript template with scalable defaults.
      </p>
      <section className="card">
        <h2>XSS Sanitization Preview</h2>
        <div dangerouslySetInnerHTML={{ __html: safeSnippet }} />
      </section>
    </main>
  );
}
