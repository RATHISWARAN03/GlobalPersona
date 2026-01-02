import "@/styles/campaigns.css";
import { campaigns } from "@/data/campaigns";

export default function CampaignsPage() {
  return (
    <div className="campaigns-page">
      <div className="campaigns-header">
        <h1>Campaigns</h1>
        <p>Manage and track your email campaigns</p>
      </div>

      <div className="campaign-card">
        <table className="campaign-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Audience</th>
              <th>Open Rate</th>
              <th>Click Rate</th>
              <th>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => (
              <tr key={c.id}>
                <td className="name" data-label="Name">
                  {c.name}
                </td>
                <td data-label="Status">
                  <span className={`status ${c.status.toLowerCase()}`}>
                    {c.status}
                  </span>
                </td>
                <td data-label="Audience">{c.audience}</td>
                <td data-label="Open Rate" className="metric">
                  <strong>{c.openRate}</strong>
                </td>
                <td data-label="Click Rate" className="metric">
                  <strong>{c.clickRate}</strong>
                </td>
                <td data-label="Updated">{c.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
