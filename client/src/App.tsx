const featureCards = [
  {
    title: "Opportunity Scanner",
    text: "Review niche ideas, pricing angles, and market signals in one place.",
  },
  {
    title: "Blueprint Drafting",
    text: "Turn a raw idea into a cleaner SaaS launch outline with validation prompts.",
  },
  {
    title: "Founder Workflow",
    text: "Track what to research next when you are still shaping the product direction.",
  },
];

export function App() {
  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Portfolio Recovery Build</p>
        <h1>AI SaaS Opportunity Hunter</h1>
        <p className="lede">
          This restored client is a lightweight working shell for evaluating AI SaaS ideas,
          opportunity notes, and validation steps from the current repository snapshot.
        </p>
      </section>

      <section className="grid">
        {featureCards.map((card) => (
          <article className="card" key={card.title}>
            <h2>{card.title}</h2>
            <p>{card.text}</p>
          </article>
        ))}
      </section>

      <section className="status">
        <h2>Current recovery status</h2>
        <ul>
          <li>Vite client restored</li>
          <li>Express health endpoint available</li>
          <li>Build and runtime can now be verified locally</li>
        </ul>
      </section>
    </main>
  );
}
