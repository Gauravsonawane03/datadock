function ImportHistory() {
  return (
    <main className="workspace">
      <h1>Import History</h1>
      <p className="page-description">
        View and manage all your previous CSV imports.
      </p>
      <section className="import-history">
        <h2>All Imports</h2>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Filename</th>
                <th>Import Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>sales.csv</td>
                <td>08 Dec 2026</td>
                <td>
                  <span className="status status--success">Completed</span>
                </td>
                <td>
                  <button className="view-details-button">View Details</button>
                </td>
              </tr>
              <tr>
                <td>customers.csv</td>
                <td>07 Dec 2026</td>
                <td>
                    <span className="status status--success">Completed</span>
                </td>
                <td>
                     <button className="view-details-button">View Details</button>
                </td>
              </tr>
              <tr>
                <td>inventory.csv</td>
                <td>06 Dec 2026</td>
                <td>
                    <span className="status status--warning">Needs Attention</span>
                </td>
                <td>
                     <button className="view-details-button">View Details</button>
                </td>
              </tr>
              <tr>
                <td>leads.csv</td>
                <td>05 Dec 2026</td>
                <td>
                    <span className="status status--success">Completed</span>
                </td>
                <td>
                     <button className="view-details-button">View Details</button>
                </td>
              </tr>
              <tr>
                <td>products.csv</td>
                <td>04 Dec 2026</td>
                <td>
                    <span className="status status--failed">Failed</span>
                </td>
                <td>
                     <button className="view-details-button">View Details</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default ImportHistory;
