import "@/styles/audience.css";

export default function AudiencePage() {
  return (
    <div className="audience-page">
      {/* Header */}
      <div className="audience-header">
        <h1>Audience</h1>
        <p>Manage, segment, and understand your subscribers</p>
      </div>

      {/* Summary Cards */}
      <div className="audience-grid">
        <div className="audience-card">
          <span className="label">Total Subscribers</span>
          <h2>12,450</h2>
          <p className="meta">+420 this month</p>
        </div>

        <div className="audience-card">
          <span className="label">Active Subscribers</span>
          <h2>9,820</h2>
          <p className="meta">79% engagement rate</p>
        </div>

        <div className="audience-card">
          <span className="label">Inactive Subscribers</span>
          <h2>2,630</h2>
          <p className="meta">Need re-engagement</p>
        </div>

        <div className="audience-card">
          <span className="label">Unsubscribed</span>
          <h2>310</h2>
          <p className="meta">Last 30 days</p>
        </div>
      </div>

      {/* Audience Table */}
      <div className="audience-section">
        <h2>Audience Overview</h2>

        <table className="audience-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Segment</th>
              <th>Last Active</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rathis</td>
              <td>rathis@example.com</td>
              <td>
                <span className="status active">Active</span>
              </td>
              <td>Premium Users</td>
              <td>2025-01-18</td>
            </tr>

            <tr>
              <td>Tharun</td>
              <td>tharun@example.com</td>
              <td>
                <span className="status inactive">Inactive</span>
              </td>
              <td>Weekly Readers</td>
              <td>2024-12-30</td>
            </tr>

            <tr>
              <td>Sam</td>
              <td>sam@example.com</td>
              <td>
                <span className="status unsubscribed">Unsubscribed</span>
              </td>
              <td>—</td>
              <td>2024-12-10</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Insights */}
      <div className="audience-section">
        <h2>Insights</h2>
        <ul className="insights-list">
          <li>Premium users have the highest open rates.</li>
          <li>Weekly readers respond best to newsletters.</li>
          <li>
            Inactive users should be targeted with re-engagement campaigns.
          </li>
          <li>Unsubscribe rate is below industry average.</li>
        </ul>
      </div>
    </div>
  );
}
