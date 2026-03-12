import Link from 'next/link';

export default function RootPage() {
  return (
    <main style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', fontFamily: `'Inter', system-ui, sans-serif`, padding: '2rem 1.5rem', color: '#333' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .container { max-width: 900px; margin: 0 auto; }
        .header { text-align: center; margin-bottom: 3rem; }
        .header h1 { font-size: 2.25rem; font-weight: 800; color: #1a202c; margin-bottom: 0.75rem; letter-spacing: -0.05em; }
        .header p { font-size: 1rem; color: #4a5568; max-width: 600px; margin: 0 auto; }
        .card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; }
        .card { background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.5); border-radius: 16px; padding: 2rem 1.5rem; text-decoration: none; color: inherit; display: flex; flex-direction: column; align-items: center; text-align: center; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.05); }
        .card:hover { transform: translateY(-5px); background: rgba(255, 255, 255, 0.95); box-shadow: 0 20px 40px -5px rgba(0, 0, 0, 0.1); border-color: #3182ce; }
        .card-icon { font-size: 2.5rem; margin-bottom: 1rem; transition: transform 0.3s ease; }
        .card:hover .card-icon { transform: scale(1.1); }
        .card h2 { font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem; color: #2d3748; }
        .card p { color: #718096; line-height: 1.4; font-size: 0.9rem; }
      `}} />
      <div className="container">
        <header className="header">
          <h1>PLC RMS Platform</h1>
          <p>Manage your sheets and platform settings from one unified dashboard.</p>
        </header>

        <div className="card-grid">
          <Link href="/create" className="card">
            <div className="card-icon">➕</div>
            <h2>Create New Sheet</h2>
            <p>Start a new data sheet configuration from scratch.</p>
          </Link>
          
          <Link href="/sheet" className="card">
            <div className="card-icon">📄</div>
            <h2>Sheet List</h2>
            <p>Browse, view, and manage your existing sheets.</p>
          </Link>

          <Link href="/setting" className="card">
            <div className="card-icon">⚙️</div>
            <h2>Settings</h2>
            <p>Configure platform preferences and defaults.</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
