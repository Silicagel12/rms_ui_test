import Link from 'next/link';
import { getSheets } from '../../actions';

export const dynamic = 'force-dynamic';

export default async function SheetListPage() {
  const sheets = await getSheets();

  return (
    <main style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: `'Inter', system-ui, sans-serif`, padding: '2rem 1.5rem', color: '#1e293b' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .container { max-width: 800px; margin: 0 auto; }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .header h1 { font-size: 2rem; font-weight: 700; color: #0f172a; }
        .nav-link { color: #3b82f6; text-decoration: none; font-weight: 500; font-size: 0.9rem; padding: 0.5rem 1rem; border-radius: 8px; background: #eff6ff; transition: background 0.2s; }
        .nav-link:hover { background: #dceaf5; }
        .sheet-list { display: flex; flex-direction: column; gap: 0.75rem; }
        .sheet-item { display: flex; justify-content: space-between; align-items: center; background: #ffffff; padding: 1.25rem 1.5rem; border-radius: 12px; border: 1px solid #e2e8f0; text-decoration: none; color: inherit; transition: all 0.2s ease; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
        .sheet-item:hover { transform: translateX(5px); border-color: #cbd5e1; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); }
        .sheet-info h2 { font-size: 1.1rem; font-weight: 600; margin-bottom: 0.25rem; color: #1e293b; }
        .sheet-info p { font-size: 0.8rem; color: #64748b; }
        .sheet-action { display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 50%; background: #f1f5f9; color: #3b82f6; transition: background 0.2s; }
        .sheet-item:hover .sheet-action { background: #3b82f6; color: #ffffff; }
      `}} />
      <div className="container">
        <header className="header">
          <h1>Select a Sheet</h1>
          <Link href="/" className="nav-link">
            &larr; Back to Dashboard
          </Link>
        </header>

        <div className="sheet-list">
          {sheets.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: '#64748b' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
              <p>저장된 시트가 없습니다.</p>
              <Link href="/create" style={{ display: 'inline-block', marginTop: '1rem', color: '#3b82f6', textDecoration: 'underline' }}>새 시트 만들기</Link>
            </div>
          ) : (
            sheets.map((sheet: any) => (
              <Link key={sheet.id} href={`/sheet/${sheet.id}`} className="sheet-item">
                <div className="sheet-info">
                  <h2>{sheet.title}</h2>
                  <p>ID: {sheet.id} &bull; Last Modified: {sheet.lastModified}</p>
                </div>
                <div className="sheet-action">
                  <span>&rarr;</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
