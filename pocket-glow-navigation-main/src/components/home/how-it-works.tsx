const steps = [
  {
    num: "01",
    title: "Discover your direction",
    body: "Explore opportunities that align with your interests and skills.",
  },
  {
    num: "02",
    title: "Prepare with purpose",
    body: "Build your skills and strengthen your career preparation.",
  },
  {
    num: "03",
    title: "Take the next step",
    body: "Use verified application information when real listings are available.",
  },
];

export function HowItWorks() {
  return (
    <section style={{ paddingBlock: "72px", background: "var(--card)" }}>
      <div className="shell-width">
        <div className="how-it-works-grid">
          {/* Left sticky column */}
          <div className="how-it-works-left">
            <p className="text-eyebrow text-primary">A clearer path ahead</p>
            <h2 className="text-h2" style={{ marginTop: 8, marginBottom: 16 }}>
              How it works
            </h2>
            <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.8 }}>
              Three simple steps from curiosity to confident career preparation.
            </p>
          </div>

          {/* Right steps column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {steps.map((step) => (
              <div key={step.num} className="how-it-works-step">
                <span className="text-h1 serif-accent text-primary">{step.num}</span>
                <h3 className="text-h3" style={{ marginTop: 12, marginBottom: 8 }}>
                  {step.title}
                </h3>
                <p
                  className="text-sm text-muted-foreground"
                  style={{ lineHeight: 1.75, maxWidth: 480 }}
                >
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
