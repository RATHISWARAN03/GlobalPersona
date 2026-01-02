import "@/styles/templates.css";

export default function TemplatesPage() {
  return (
    <div className="templates-page">
      {/* Header */}
      <div className="templates-header">
        <h1>Templates</h1>
        <p>Create, manage, and reuse email templates for your campaigns</p>
      </div>

      {/* Action Bar */}
      <div className="templates-actions">
        <button className="primary-btn">+ Create Template</button>
      </div>

      {/* Templates Grid */}
      <div className="templates-grid">
        <div className="template-card">
          <h3>Product Launch</h3>
          <p>High-conversion template for announcing new products</p>

          <div className="template-meta">
            <span>Used in 4 campaigns</span>
            <span>Last edited: 2025-01-12</span>
          </div>

          <div className="template-actions">
            <button>Edit</button>
            <button className="secondary">Preview</button>
          </div>
        </div>

        <div className="template-card">
          <h3>Weekly Newsletter</h3>
          <p>Clean and readable layout for weekly updates</p>

          <div className="template-meta">
            <span>Used in 12 campaigns</span>
            <span>Last edited: 2025-01-18</span>
          </div>

          <div className="template-actions">
            <button>Edit</button>
            <button className="secondary">Preview</button>
          </div>
        </div>

        <div className="template-card">
          <h3>Festive Offer</h3>
          <p>Promotional template for festive discounts</p>

          <div className="template-meta">
            <span>Used in 2 campaigns</span>
            <span>Last edited: 2025-01-20</span>
          </div>

          <div className="template-actions">
            <button>Edit</button>
            <button className="secondary">Preview</button>
          </div>
        </div>

        <div className="template-card">
          <h3>Re-engagement</h3>
          <p>Designed to bring inactive users back</p>

          <div className="template-meta">
            <span>Used in 3 campaigns</span>
            <span>Last edited: 2025-01-08</span>
          </div>

          <div className="template-actions">
            <button>Edit</button>
            <button className="secondary">Preview</button>
          </div>
        </div>
      </div>
    </div>
  );
}
