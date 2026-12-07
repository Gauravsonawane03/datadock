function Workspace() {
  return (
    <main className="workspace">
      <h1>Dashboard</h1>

      <section className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Imports</h3>
          <p>24</p>
        </div>

        <div className="stat-card">
          <h3>Successful Imports</h3>
          <p>18</p>
        </div>

        <div className="stat-card">
          <h3>Needs Attention</h3>
          <p>6</p>
        </div>
      </section>

      <section className="recent-imports">
        <h2>Recent Imports</h2>
        {/* Imports table */}
      </section>
    </main>
  );
}

export default Workspace;
