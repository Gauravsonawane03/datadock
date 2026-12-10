function Dashboard() {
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
        <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Filename</th>
              <th>Date</th>
              <th>Total Records</th>
              <th>Successful Records</th>
              <th>Failed Records</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>sales.csv</td>
              <td>08 Dec 2026</td>
              <td>1200</td>
              <td>1180</td>
              <td>20</td>
              <td><span className="status status--success">Completed</span></td>
            </tr>
             <tr>
              <td>customers.csv</td>
              <td>07 Dec 2026</td>
              <td>850</td>
              <td>850</td>
              <td>0</td>
              <td><span className="status status--success">Completed</span></td>
            </tr>
             <tr>
              <td>inventory.csv</td>
              <td>06 Dec 2026</td>
              <td>2400</td>
              <td>2250</td>
              <td>150</td>
              <td><span className="status status--warning">Needs Attention</span></td>
            </tr>
             <tr>
              <td>leads.csv</td>
              <td>05 Dec 2026</td>
              <td>620</td>
              <td>610</td>
              <td>10</td>
              <td><span className="status status--success">Completed</span></td>
            </tr>
             <tr>
              <td>products.csv</td>
              <td>04 Dec 2026</td>
              <td>1050</td>
              <td>0</td>
              <td>1050</td>
              <td><span className="status status--failed">Failed</span></td>
            </tr>
          </tbody>
        </table>
        </div>
      </section>
    </main>
  )
}

export default Dashboard;