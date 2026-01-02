import "./dashboard.css";

export default function DashboardPage() {
  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <div className="page-title">
          <h1>Dashboard</h1>
          <p>Track performance and engagement of your email campaigns</p>
        </div>

        <div className="cards-grid">
          <div className="stat-card">
            <span className="label">Total Campaigns</span>
            <h2>24</h2>
            <p className="meta">+3 this month</p>
          </div>

          <div className="stat-card">
            <span className="label">Open Rate</span>
            <h2>38%</h2>
            <p className="meta">Industry avg: 30%</p>
          </div>

          <div className="stat-card">
            <span className="label">Click Rate</span>
            <h2>12%</h2>
            <p className="meta">+2.1% increase</p>
          </div>

          <div className="stat-card wide">
            <span className="label">Last Campaign Performance</span>
            <h2>8,420</h2>
            <p className="meta">Emails delivered successfully</p>
          </div>
        </div>
      </div>
    </div>
  );
}
