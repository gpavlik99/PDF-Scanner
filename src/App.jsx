import { useState, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #f4f3f0;
    color: #1a1a1a;
    min-height: 100vh;
  }

  :root {
    --teal: #0d9488;
    --teal-light: #e0f2f1;
    --teal-dark: #0f766e;
    --amber: #d97706;
    --amber-light: #fef3c7;
    --red: #dc2626;
    --red-light: #fee2e2;
    --slate: #64748b;
    --border: #e2e0dc;
    --card: #ffffff;
    --surface: #f4f3f0;
  }

  .layout {
    display: flex;
    min-height: 100vh;
  }

  /* Sidebar */
  .sidebar {
    width: 220px;
    background: #1a1a1a;
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex-shrink: 0;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    margin-bottom: 16px;
  }

  .logo-icon {
    width: 32px;
    height: 32px;
    background: var(--teal);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 700;
    color: white;
    font-family: 'DM Mono', monospace;
  }

  .logo-text {
    font-size: 13px;
    font-weight: 600;
    color: white;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: 8px;
    font-size: 13.5px;
    font-weight: 500;
    color: #94a3b8;
    cursor: pointer;
    transition: all 0.15s;
    border: none;
    background: none;
    width: 100%;
    text-align: left;
  }

  .nav-item:hover { background: #2a2a2a; color: #e2e8f0; }
  .nav-item.active { background: var(--teal); color: white; }
  .nav-icon { font-size: 15px; width: 18px; }

  .nav-section {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1.2px;
    color: #475569;
    padding: 16px 12px 6px;
  }

  .sidebar-footer {
    margin-top: auto;
    padding-top: 16px;
    border-top: 1px solid #2a2a2a;
  }

  /* Main */
  .main {
    flex: 1;
    overflow-y: auto;
    padding: 32px 36px;
  }

  .page-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 28px;
  }

  .page-title {
    font-size: 24px;
    font-weight: 600;
    color: #0f172a;
    letter-spacing: -0.3px;
  }

  .page-subtitle {
    font-size: 13.5px;
    color: var(--slate);
    margin-top: 3px;
  }

  /* Stats */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin-bottom: 28px;
  }

  .stat-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .stat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .stat-label {
    font-size: 12.5px;
    font-weight: 500;
    color: var(--slate);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .stat-value {
    font-size: 28px;
    font-weight: 600;
    color: #0f172a;
    font-family: 'DM Mono', monospace;
    letter-spacing: -1px;
  }

  .stat-sub {
    font-size: 12px;
    color: #94a3b8;
  }

  .stat-icon { font-size: 18px; }

  /* Tabs */
  .tab-bar {
    display: flex;
    gap: 4px;
    background: #e8e6e1;
    border-radius: 10px;
    padding: 4px;
    margin-bottom: 24px;
    width: fit-content;
  }

  .tab {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 8px 18px;
    border-radius: 7px;
    font-size: 13.5px;
    font-weight: 500;
    color: #64748b;
    cursor: pointer;
    border: none;
    background: none;
    transition: all 0.15s;
    white-space: nowrap;
  }

  .tab.active {
    background: white;
    color: #0f172a;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  }

  .tab:hover:not(.active) { color: #334155; }
  .tab-icon { font-size: 14px; }

  /* Cards */
  .card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 26px 28px;
  }

  .card-title {
    font-size: 15px;
    font-weight: 600;
    color: #0f172a;
    margin-bottom: 4px;
  }

  .card-desc {
    font-size: 13px;
    color: var(--slate);
    margin-bottom: 22px;
    line-height: 1.5;
  }

  /* Form */
  .form-group {
    margin-bottom: 18px;
  }

  .form-label {
    display: block;
    font-size: 12.5px;
    font-weight: 600;
    color: #374151;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 7px;
  }

  .form-input {
    width: 100%;
    padding: 10px 14px;
    border: 1.5px solid var(--border);
    border-radius: 8px;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    color: #1a1a1a;
    background: #fafaf9;
    transition: border-color 0.15s;
    outline: none;
  }

  .form-input:focus { border-color: var(--teal); background: white; }
  .form-input::placeholder { color: #94a3b8; }

  .form-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }

  .form-hint {
    font-size: 11.5px;
    color: #94a3b8;
    margin-top: 5px;
  }

  /* Upload Zone */
  .upload-zone {
    border: 2px dashed var(--border);
    border-radius: 12px;
    padding: 40px 24px;
    text-align: center;
    background: #fafaf9;
    transition: all 0.2s;
    cursor: pointer;
    margin-bottom: 18px;
  }

  .upload-zone:hover, .upload-zone.drag-over {
    border-color: var(--teal);
    background: var(--teal-light);
  }

  .upload-icon {
    font-size: 32px;
    margin-bottom: 10px;
  }

  .upload-title {
    font-size: 15px;
    font-weight: 600;
    color: #0f172a;
    margin-bottom: 5px;
  }

  .upload-sub {
    font-size: 13px;
    color: var(--slate);
    margin-bottom: 14px;
  }

  .upload-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 18px;
    background: white;
    border: 1.5px solid var(--border);
    border-radius: 7px;
    font-size: 13px;
    font-weight: 500;
    color: #374151;
    cursor: pointer;
    transition: all 0.15s;
  }

  .upload-btn:hover { border-color: var(--teal); color: var(--teal); }

  /* File list */
  .file-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 18px;
  }

  .file-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: #f8fafc;
    border: 1px solid var(--border);
    border-radius: 8px;
  }

  .file-icon { font-size: 18px; }

  .file-info { flex: 1; }

  .file-name {
    font-size: 13.5px;
    font-weight: 500;
    color: #1a1a1a;
  }

  .file-size {
    font-size: 11.5px;
    color: #94a3b8;
    margin-top: 1px;
  }

  .file-remove {
    font-size: 16px;
    color: #94a3b8;
    cursor: pointer;
    background: none;
    border: none;
    padding: 2px;
    border-radius: 4px;
    transition: color 0.15s;
  }

  .file-remove:hover { color: var(--red); }

  /* S3 Config */
  .s3-section {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .s3-status {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    border-radius: 9px;
    font-size: 13.5px;
    font-weight: 500;
  }

  .s3-status.connected {
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    color: #166534;
  }

  .s3-status.disconnected {
    background: var(--amber-light);
    border: 1px solid #fcd34d;
    color: #92400e;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .status-dot.green { background: #22c55e; }
  .status-dot.amber { background: var(--amber); }

  .toggle-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    background: #fafaf9;
    border: 1px solid var(--border);
    border-radius: 9px;
  }

  .toggle-label { font-size: 13.5px; font-weight: 500; color: #1a1a1a; }
  .toggle-sub { font-size: 12px; color: var(--slate); margin-top: 2px; }

  .toggle {
    width: 40px;
    height: 22px;
    background: #cbd5e1;
    border-radius: 11px;
    position: relative;
    cursor: pointer;
    transition: background 0.2s;
    border: none;
    flex-shrink: 0;
  }

  .toggle.on { background: var(--teal); }

  .toggle::after {
    content: '';
    position: absolute;
    width: 16px;
    height: 16px;
    background: white;
    border-radius: 50%;
    top: 3px;
    left: 3px;
    transition: transform 0.2s;
    box-shadow: 0 1px 3px rgba(0,0,0,0.2);
  }

  .toggle.on::after { transform: translateX(18px); }

  .schedule-options {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }

  .schedule-opt {
    padding: 9px 12px;
    border: 1.5px solid var(--border);
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    color: #64748b;
    cursor: pointer;
    text-align: center;
    background: white;
    transition: all 0.15s;
    border: none;
  }

  .schedule-opt.selected {
    border: 1.5px solid var(--teal);
    color: var(--teal);
    background: var(--teal-light);
  }

  /* Divider */
  .divider {
    border: none;
    border-top: 1px solid var(--border);
    margin: 20px 0;
  }

  /* Buttons */
  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 10px 22px;
    background: #1a1a1a;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.15s;
  }

  .btn-primary:hover { background: #0f172a; transform: translateY(-1px); }

  .btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 10px 18px;
    background: white;
    color: #374151;
    border: 1.5px solid var(--border);
    border-radius: 8px;
    font-size: 13.5px;
    font-weight: 500;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.15s;
  }

  .btn-secondary:hover { border-color: #94a3b8; background: #f8fafc; }

  .btn-teal {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 10px 22px;
    background: var(--teal);
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.15s;
  }

  .btn-teal:hover { background: var(--teal-dark); transform: translateY(-1px); }

  .btn-row {
    display: flex;
    gap: 10px;
    align-items: center;
    margin-top: 22px;
  }

  /* Badge */
  .badge {
    display: inline-flex;
    align-items: center;
    padding: 2px 8px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .badge-new {
    background: var(--teal-light);
    color: var(--teal-dark);
  }

  .badge-beta {
    background: var(--amber-light);
    color: var(--amber);
  }

  /* Info box */
  .info-box {
    display: flex;
    gap: 12px;
    padding: 14px 16px;
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    border-radius: 9px;
    margin-bottom: 20px;
  }

  .info-icon { font-size: 16px; flex-shrink: 0; margin-top: 1px; }

  .info-text {
    font-size: 13px;
    color: #1e40af;
    line-height: 1.5;
  }

  /* Scan History */
  .history-table {
    width: 100%;
    border-collapse: collapse;
  }

  .history-table th {
    font-size: 11.5px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: var(--slate);
    padding: 10px 14px;
    text-align: left;
    border-bottom: 1px solid var(--border);
  }

  .history-table td {
    font-size: 13.5px;
    padding: 12px 14px;
    border-bottom: 1px solid #f1f0ec;
    color: #1a1a1a;
    vertical-align: middle;
  }

  .history-table tr:hover td { background: #fafaf9; }

  .source-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border-radius: 6px;
    font-size: 11.5px;
    font-weight: 500;
  }

  .source-site { background: #f0f9ff; color: #0369a1; }
  .source-upload { background: #faf5ff; color: #7e22ce; }
  .source-s3 { background: #fff7ed; color: #c2410c; }

  .status-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border-radius: 20px;
    font-size: 11.5px;
    font-weight: 600;
  }

  .status-complete { background: #f0fdf4; color: #166534; }
  .status-running { background: var(--teal-light); color: var(--teal-dark); }
  .status-failed { background: var(--red-light); color: var(--red); }

  .mono { font-family: 'DM Mono', monospace; font-size: 12.5px; }

  .empty-state {
    text-align: center;
    padding: 48px 24px;
    color: var(--slate);
  }

  .empty-icon { font-size: 36px; margin-bottom: 10px; }
  .empty-title { font-size: 15px; font-weight: 600; color: #374151; margin-bottom: 5px; }
  .empty-sub { font-size: 13px; }
`;

const MOCK_HISTORY = [
  { id: 1, name: "mass.gov/forms", source: "site", pdfs: 14, issues: 38, status: "complete", date: "Feb 11, 2026", type: "🌐" },
  { id: 2, name: "annual-report-2024.pdf", source: "upload", pdfs: 1, issues: 12, status: "complete", date: "Feb 10, 2026", type: "📤" },
  { id: 3, name: "s3://mass-docs/policies/", source: "s3", pdfs: 6, issues: 0, status: "running", date: "Feb 11, 2026", type: "☁️" },
  { id: 4, name: "mass.gov/services", source: "site", pdfs: 0, issues: 0, status: "failed", date: "Feb 9, 2026", type: "🌐" },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("new");
  const [scanMode, setScanMode] = useState("site");
  const [files, setFiles] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [s3AutoEnabled, setS3AutoEnabled] = useState(false);
  const [notifyEnabled, setNotifyEnabled] = useState(true);
  const [schedule, setSchedule] = useState("daily");
  const fileInputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = Array.from(e.dataTransfer.files).filter(f => f.name.endsWith(".pdf"));
    setFiles(prev => [...prev, ...dropped]);
  };

  const handleFileSelect = (e) => {
    const selected = Array.from(e.target.files);
    setFiles(prev => [...prev, ...selected]);
  };

  const removeFile = (idx) => setFiles(prev => prev.filter((_, i) => i !== idx));

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  };

  return (
    <>
      <style>{styles}</style>
      <div className="layout">

        {/* Sidebar */}
        <div className="sidebar">
          <div className="logo">
            <div className="logo-icon">LC</div>
            <div className="logo-text">Last Call</div>
          </div>

          <div className="nav-section">Main</div>
          <button className="nav-item active"><span className="nav-icon">⊞</span> Dashboard</button>
          <button className="nav-item"><span className="nav-icon">⟳</span> Scans</button>
          <button className="nav-item"><span className="nav-icon">📋</span> Reports</button>

          <div className="nav-section">Sources</div>
          <button className="nav-item"><span className="nav-icon">🌐</span> Site Scan</button>
          <button className="nav-item"><span className="nav-icon">📤</span> Upload</button>
          <button className="nav-item"><span className="nav-icon">☁️</span> S3 Buckets</button>

          <div className="nav-section">Settings</div>
          <button className="nav-item"><span className="nav-icon">🔔</span> Notifications</button>
          <button className="nav-item"><span className="nav-icon">⚙️</span> Settings</button>

          <div className="sidebar-footer">
            <button className="nav-item"><span className="nav-icon">→</span> Sign Out</button>
          </div>
        </div>

        {/* Main Content */}
        <div className="main">
          <div className="page-header">
            <div>
              <div className="page-title">Dashboard</div>
              <div className="page-subtitle">Scan PDFs for WCAG 2.1 AA + PDF/UA-1 accessibility compliance</div>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-label">Total Scans</span>
                <span className="stat-icon">📊</span>
              </div>
              <div className="stat-value">4</div>
              <div className="stat-sub">All time scans</div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-label">Completed</span>
                <span className="stat-icon">✅</span>
              </div>
              <div className="stat-value">2</div>
              <div className="stat-sub">Successfully finished</div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-label">PDFs Scanned</span>
                <span className="stat-icon">📄</span>
              </div>
              <div className="stat-value">21</div>
              <div className="stat-sub">Documents analyzed</div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-label">Issues Found</span>
                <span className="stat-icon">⚠️</span>
              </div>
              <div className="stat-value">50</div>
              <div className="stat-sub">Accessibility issues</div>
            </div>
          </div>

          {/* Tab Bar */}
          <div className="tab-bar">
            <button className={`tab ${activeTab === "new" ? "active" : ""}`} onClick={() => setActiveTab("new")}>
              <span className="tab-icon">+</span> New Scan
            </button>
            <button className={`tab ${activeTab === "history" ? "active" : ""}`} onClick={() => setActiveTab("history")}>
              <span className="tab-icon">🕐</span> Scan History
            </button>
          </div>

          {/* NEW SCAN TAB */}
          {activeTab === "new" && (
            <div>
              {/* Mode Selector */}
              <div style={{ display: "flex", gap: "12px", marginBottom: "22px" }}>
                {[
                  { id: "site", icon: "🌐", label: "Scan Website", sub: "Crawl a URL for PDFs" },
                  { id: "upload", icon: "📤", label: "Upload PDFs", sub: "Manually upload files", badge: "new" },
                  { id: "s3", icon: "☁️", label: "S3 Automation", sub: "Auto-scan a bucket", badge: "beta" },
                ].map(mode => (
                  <div
                    key={mode.id}
                    onClick={() => setScanMode(mode.id)}
                    style={{
                      flex: 1,
                      padding: "16px 18px",
                      border: `2px solid ${scanMode === mode.id ? "var(--teal)" : "var(--border)"}`,
                      borderRadius: "12px",
                      background: scanMode === mode.id ? "var(--teal-light)" : "white",
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                      <span style={{ fontSize: "22px" }}>{mode.icon}</span>
                      {mode.badge && (
                        <span className={`badge badge-${mode.badge === "new" ? "new" : "beta"}`}>{mode.badge}</span>
                      )}
                    </div>
                    <div style={{ fontSize: "14px", fontWeight: "600", color: scanMode === mode.id ? "var(--teal-dark)" : "#0f172a" }}>{mode.label}</div>
                    <div style={{ fontSize: "12px", color: "var(--slate)", marginTop: "2px" }}>{mode.sub}</div>
                  </div>
                ))}
              </div>

              {/* SITE SCAN */}
              {scanMode === "site" && (
                <div className="card">
                  <div className="card-title">Scan Website for PDFs</div>
                  <div className="card-desc">Enter a website URL and we'll crawl it to find all PDF documents, then scan each one for accessibility issues using veraPDF + WCAG 2.1 AA rules.</div>

                  <div className="form-group">
                    <label className="form-label">Website URL</label>
                    <input className="form-input" placeholder="https://www.mass.gov" />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Advanced Options</label>
                    <div className="form-row">
                      <div>
                        <input className="form-input" defaultValue="3" />
                        <div className="form-hint">Max crawl depth (1–10)</div>
                      </div>
                      <div>
                        <input className="form-input" defaultValue="500" />
                        <div className="form-hint">Max pages to visit</div>
                      </div>
                      <div>
                        <input className="form-input" defaultValue="1000" />
                        <div className="form-hint">Delay between requests (ms)</div>
                      </div>
                    </div>
                  </div>

                  <div className="btn-row">
                    <button className="btn-primary">▶ Start Scan</button>
                    <button className="btn-secondary">Preview PDFs First</button>
                  </div>
                </div>
              )}

              {/* MANUAL UPLOAD */}
              {scanMode === "upload" && (
                <div className="card">
                  <div className="card-title">Upload PDFs for Scanning</div>
                  <div className="card-desc">Upload one or more PDF files directly. Each file will be scanned for WCAG 2.1 AA and PDF/UA-1 compliance issues using veraPDF.</div>

                  <div
                    className={`upload-zone ${dragOver ? "drag-over" : ""}`}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <div className="upload-icon">📎</div>
                    <div className="upload-title">Drop PDF files here</div>
                    <div className="upload-sub">or click to browse your computer</div>
                    <button className="upload-btn" onClick={e => { e.stopPropagation(); fileInputRef.current?.click(); }}>
                      📂 Browse Files
                    </button>
                    <div style={{ fontSize: "11.5px", color: "#94a3b8", marginTop: "12px" }}>
                      PDF files only · Max 50MB per file · Up to 25 files
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf"
                      multiple
                      style={{ display: "none" }}
                      onChange={handleFileSelect}
                    />
                  </div>

                  {files.length > 0 && (
                    <>
                      <div style={{ fontSize: "12.5px", fontWeight: "600", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "10px" }}>
                        {files.length} file{files.length > 1 ? "s" : ""} ready to scan
                      </div>
                      <div className="file-list">
                        {files.map((f, i) => (
                          <div className="file-item" key={i}>
                            <span className="file-icon">📄</span>
                            <div className="file-info">
                              <div className="file-name">{f.name}</div>
                              <div className="file-size">{formatSize(f.size)}</div>
                            </div>
                            <button className="file-remove" onClick={() => removeFile(i)}>✕</button>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {files.length === 0 && (
                    <div className="info-box">
                      <span className="info-icon">ℹ️</span>
                      <div className="info-text">
                        After uploading, you can choose to scan all files at once or select specific ones. Results will appear in your scan history and can be exported as CSV or PDF report.
                      </div>
                    </div>
                  )}

                  <div className="btn-row">
                    <button className="btn-primary" disabled={files.length === 0} style={{ opacity: files.length === 0 ? 0.5 : 1 }}>
                      ▶ Scan {files.length > 0 ? `${files.length} File${files.length > 1 ? "s" : ""}` : "Files"}
                    </button>
                    {files.length > 0 && (
                      <button className="btn-secondary" onClick={() => setFiles([])}>Clear All</button>
                    )}
                  </div>
                </div>
              )}

              {/* S3 AUTOMATION */}
              {scanMode === "s3" && (
                <div className="card">
                  <div className="card-title">S3 Bucket Automation</div>
                  <div className="card-desc">Connect an AWS S3 bucket and any PDF dropped into it will be automatically scanned. Results are sent to your dashboard and optionally via email or Slack.</div>

                  <div className="s3-section">

                    <div className={`s3-status ${s3AutoEnabled ? "connected" : "disconnected"}`}>
                      <span className={`status-dot ${s3AutoEnabled ? "green" : "amber"}`}></span>
                      {s3AutoEnabled ? "S3 automation is active — watching for new PDFs" : "S3 automation is not configured"}
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">S3 Bucket Name</label>
                      <input className="form-input" placeholder="mass-accessibility-docs" />
                    </div>

                    <div className="form-row">
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">AWS Region</label>
                        <input className="form-input" placeholder="us-east-1" />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Folder / Prefix (optional)</label>
                        <input className="form-input" placeholder="pdfs/incoming/" />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">AWS IAM Role ARN</label>
                        <input className="form-input" placeholder="arn:aws:iam::..." />
                      </div>
                    </div>

                    <hr className="divider" style={{ margin: "4px 0" }} />

                    <div style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px" }}>Automation Settings</div>

                    <div className="toggle-row">
                      <div>
                        <div className="toggle-label">Auto-scan on file drop</div>
                        <div className="toggle-sub">Scan new PDFs automatically when added to bucket</div>
                      </div>
                      <button className={`toggle ${s3AutoEnabled ? "on" : ""}`} onClick={() => setS3AutoEnabled(!s3AutoEnabled)} />
                    </div>

                    <div className="toggle-row">
                      <div>
                        <div className="toggle-label">Scheduled re-scan</div>
                        <div className="toggle-sub">Re-scan all bucket PDFs on a schedule</div>
                      </div>
                      <button className={`toggle ${notifyEnabled ? "on" : ""}`} onClick={() => setNotifyEnabled(!notifyEnabled)} />
                    </div>

                    {notifyEnabled && (
                      <div>
                        <div style={{ fontSize: "12.5px", fontWeight: "600", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "8px" }}>Scan Frequency</div>
                        <div className="schedule-options">
                          {["hourly", "daily", "weekly", "monthly"].map(s => (
                            <button
                              key={s}
                              className={`schedule-opt ${schedule === s ? "selected" : ""}`}
                              onClick={() => setSchedule(s)}
                              style={{ border: schedule === s ? "1.5px solid var(--teal)" : "1.5px solid var(--border)" }}
                            >
                              {s.charAt(0).toUpperCase() + s.slice(1)}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <hr className="divider" style={{ margin: "4px 0" }} />

                    <div style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "8px" }}>Notifications</div>
                    <div className="form-row">
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Email</label>
                        <input className="form-input" placeholder="team@mass.gov" />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Slack Webhook (optional)</label>
                        <input className="form-input" placeholder="https://hooks.slack.com/..." />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Alert Threshold</label>
                        <select className="form-input">
                          <option>Any issues found</option>
                          <option>Critical issues only</option>
                          <option>Always (even if clean)</option>
                        </select>
                      </div>
                    </div>

                    <div className="btn-row">
                      <button className="btn-teal">💾 Save & Connect Bucket</button>
                      <button className="btn-secondary">🧪 Test Connection</button>
                      <button className="btn-secondary">▶ Scan Bucket Now</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* HISTORY TAB */}
          {activeTab === "history" && (
            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div className="card-title" style={{ marginBottom: 0 }}>Scan History</div>
                  <div style={{ fontSize: "13px", color: "var(--slate)", marginTop: "2px" }}>All scans across site crawls, uploads, and S3 buckets</div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button className="btn-secondary">⬇ Export CSV</button>
                  <button className="btn-primary">+ New Scan</button>
                </div>
              </div>

              {MOCK_HISTORY.length > 0 ? (
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>Source</th>
                      <th>Name / Path</th>
                      <th>PDFs</th>
                      <th>Issues</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_HISTORY.map(row => (
                      <tr key={row.id}>
                        <td>
                          <span className={`source-badge source-${row.source}`}>
                            {row.type} {row.source === "site" ? "Website" : row.source === "upload" ? "Upload" : "S3"}
                          </span>
                        </td>
                        <td className="mono">{row.name}</td>
                        <td className="mono">{row.pdfs}</td>
                        <td>
                          <span style={{ color: row.issues > 0 ? "var(--red)" : "#16a34a", fontWeight: 600, fontFamily: "DM Mono, monospace", fontSize: "13px" }}>
                            {row.issues > 0 ? `⚠ ${row.issues}` : "✓ 0"}
                          </span>
                        </td>
                        <td>
                          <span className={`status-pill ${row.status === "complete" ? "status-complete" : row.status === "running" ? "status-running" : "status-failed"}`}>
                            {row.status === "complete" ? "✓ Complete" : row.status === "running" ? "⟳ Running" : "✕ Failed"}
                          </span>
                        </td>
                        <td style={{ color: "var(--slate)", fontSize: "13px" }}>{row.date}</td>
                        <td>
                          <div style={{ display: "flex", gap: "6px" }}>
                            <button className="btn-secondary" style={{ padding: "5px 10px", fontSize: "12px" }}>Report</button>
                            {row.issues > 0 && (
                              <button className="btn-secondary" style={{ padding: "5px 10px", fontSize: "12px", color: "var(--teal)", borderColor: "var(--teal)" }}>Fix</button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">📭</div>
                  <div className="empty-title">No scans yet</div>
                  <div className="empty-sub">Start a new scan to see results here</div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
