function Sidebar({ currentPage, setCurrentPage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">D</div>
        <h2>dataDock</h2>
      </div>
      <nav className="sidebar-nav">
        <a
          href="#"
          className={currentPage === "dashboard" ? "active" : ""}
          onClick={(event) => {
            event.preventDefault();
            setCurrentPage("dashboard");
          }}
        >
          Dashboard
        </a>
        <a
          href="#"
          className={currentPage === "history" ? "active" : ""}
          onClick={(event) => {
            event.preventDefault();
            setCurrentPage("history");
          }}
        >
          Import History
        </a>
      </nav>
      <button className="upload-button">+ Upload CSV</button>
      <div className="sidebar-profile">
        <div className="profile-avatar">G</div>

        <div className="profile-info">
          <p>Gaurav</p>
          <span>Free Plan</span>
        </div>
      </div>
    </aside>
  );
}
export default Sidebar;
