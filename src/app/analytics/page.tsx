import "@/styles/analytics.css";

export default function AnalyticsPage() {
  return (
    <div className="analytics-page">
      {/* Header */}
      <div className="analytics-header">
        <h1>Analytics</h1>
        <p>Track performance metrics and gain insights from your campaigns</p>
      </div>

      {/* KPI Cards */}
      <div className="analytics-grid">
        <div className="analytics-card">
          <span className="label">Total Emails Sent</span>
          <h2>18,240</h2>
          <p className="meta">Across all campaigns</p>
        </div>

        <div className="analytics-card">
          <span className="label">Average Open Rate</span>
          <h2>38%</h2>
          <p className="meta">Industry avg: 30%</p>
        </div>

        <div className="analytics-card">
          <span className="label">Average Click Rate</span>
          <h2>12%</h2>
          <p className="meta">+2.1% from last month</p>
        </div>

        <div className="analytics-card">
          <span className="label">Bounce Rate</span>
          <h2>1.8%</h2>
          <p className="meta">Healthy delivery rate</p>
        </div>
      </div>

      {/* Campaign Performance */}
      <div className="analytics-section">
        <h2>Campaign Performance</h2>

        <table className="analytics-table">
          <thead>
            <tr>
              <th>Campaign</th>
              <th>Emails Sent</th>
              <th>Open Rate</th>
              <th>Click Rate</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Product Launch</td>
              <td>8,420</td>
              <td>42%</td>
              <td>18%</td>
              <td>
                <span className="status sent">Sent</span>
              </td>
            </tr>

            <tr>
              <td>Re-engagement Campaign</td>
              <td>5,120</td>
              <td>36%</td>
              <td>11%</td>
              <td>
                <span className="status sent">Sent</span>
              </td>
            </tr>

            <tr>
              <td>Weekly Newsletter</td>
              <td>—</td>
              <td>—</td>
              <td>—</td>
              <td>
                <span className="status draft">Draft</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Insights */}
      <div className="analytics-section">
        <h2>Insights</h2>
        <ul className="insights-list">
          <li>Product Launch campaign achieved the highest engagement.</li>
          <li>Emails sent between 9–11 AM show better open rates.</li>
          <li>Re-engagement campaigns improve click-through rates.</li>
          <li>Draft campaigns should be scheduled to maintain consistency.</li>
        </ul>
      </div>
    </div>
  );
}
