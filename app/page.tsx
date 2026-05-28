export default function Home() {
  const faqs = [
    {
      q: "Which automation frameworks are supported?",
      a: "We generate scripts for both Playwright and Puppeteer. Switch between them with one click from the dashboard."
    },
    {
      q: "How does smart selector generation work?",
      a: "The extension prioritizes stable attributes like data-testid, aria labels, and unique IDs before falling back to CSS paths, making scripts resilient to UI changes."
    },
    {
      q: "Can I share scripts with my team?",
      a: "Yes. The Pro plan includes team workspaces, version history, and role-based access so your whole QA team can collaborate."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Chrome Extension + Dashboard
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Record Browser Actions Into{" "}
          <span className="text-[#58a6ff]">Automation Scripts</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Click record, interact with any website, and get production-ready Playwright or Puppeteer scripts with smart selectors and built-in error handling.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Recording — $24/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. Instant access after payment.</p>
      </section>

      {/* Feature pills */}
      <section className="flex flex-wrap justify-center gap-3 mb-20">
        {["Playwright & Puppeteer", "Smart Selectors", "Error Handling", "Team Workspaces", "Script Versioning", "One-click Export"].map((f) => (
          <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#c9d1d9] text-sm px-4 py-2 rounded-full">{f}</span>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-bold text-xl">Pro</span>
            <span className="bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-2 py-1 rounded">POPULAR</span>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-bold text-white">$24</span>
            <span className="text-[#8b949e]">/month</span>
          </div>
          <ul className="space-y-3 mb-8">
            {[
              "Chrome extension (unlimited recordings)",
              "Playwright + Puppeteer export",
              "Smart selector engine",
              "Auto error handling & retries",
              "Team workspace (up to 5 members)",
              "Script version history",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5 shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs mt-20">
        &copy; {new Date().getFullYear()} Browser Automation Recorder Pro. All rights reserved.
      </footer>
    </main>
  );
}
