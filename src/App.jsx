import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>SupportAI</h2>
        <div className="navLinks">
          <span>Dashboard</span>
          <span>Analytics</span>
          <span>Automation</span>
        </div>
      </nav>

      <section className="hero">
        <div className="heroText">
          <span className="badge">AI SaaS Dashboard</span>
          <h1>AI Customer Support Dashboard</h1>
          <p>
            Modern AI-powered customer support dashboard designed to automate
            workflows, manage tickets, improve response speed, and deliver
            premium customer experiences.
          </p>

          <div className="buttons">
            <button>Live Preview</button>
            <button className="outlineBtn">Case Study</button>
          </div>
        </div>

        <div className="dashboardCard">
          <div className="cardHeader">
            <h3>Customer Analytics</h3>
            <span>+28%</span>
          </div>

          <div className="chartBox">
            <div className="chartShape"></div>
          </div>

          <div className="statsGrid">
            <div>
              <h4>1.2K</h4>
              <p>Tickets</p>
            </div>
            <div>
              <h4>98%</h4>
              <p>Satisfaction</p>
            </div>
          </div>

          <div className="aiBox">
            <h4>AI Suggestions</h4>
            <p>Smart AI-generated replies for faster support.</p>
          </div>
        </div>
      </section>

      <section className="infoGrid">
        <div className="infoCard">
          <h2>Problem</h2>
          <p>
            Businesses struggle with slow response times, manual ticket handling,
            and poor customer satisfaction.
          </p>
        </div>

        <div className="infoCard">
          <h2>Solution</h2>
          <p>
            Built an AI-powered dashboard with automation, analytics, live chat,
            and smart reply suggestions.
          </p>
        </div>
      </section>

      <section className="techSection">
        <h2>Tech Stack</h2>
        <div className="techGrid">
          <span>React.js</span>
          <span>Node.js</span>
          <span>OpenAI API</span>
          <span>MongoDB</span>
          <span>REST API</span>
          <span>Tailwind CSS</span>
        </div>
      </section>

      <section className="resultsSection">
        <h2>Project Results</h2>
        <div className="resultsGrid">
          <div>
            <h3>+40%</h3>
            <p>Faster Response Time</p>
          </div>
          <div>
            <h3>98%</h3>
            <p>Customer Satisfaction</p>
          </div>
          <div>
            <h3>1.2K+</h3>
            <p>Tickets Managed</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;