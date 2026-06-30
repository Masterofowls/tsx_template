import { sanitizeInput } from "./utils/sanitize";

const payload = `<script>alert("unsafe")</script><p>Safe content</p>`;

export function App() {
  return (
    <main className="app-shell">
      <h1>__PROJECT_NAME__</h1>
      <p>Fullstack template: React app + Express API with shared quality tooling.</p>
      <section className="card">
        <h2>Sanitized HTML snippet</h2>
        <div dangerouslySetInnerHTML={{ __html: sanitizeInput(payload) }} />
      </section>
    </main>
  );
}
