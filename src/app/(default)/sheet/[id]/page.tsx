import { getSheetById } from '../../../actions';
import SheetViewer from './SheetViewer';

export default async function ViewSheetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sheet = await getSheetById(id);
  
  if (!sheet) {
    return (
      <main style={{ padding: '4rem', textAlign: 'center', fontFamily: `'Inter', system-ui, sans-serif` }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚠️ 시트를 찾을 수 없습니다.</h1>
        <p style={{ color: '#64748b' }}>삭제되었거나 존재하지 않는 시트입니다.</p>
        <a href="/sheet" style={{ display: 'inline-block', marginTop: '2rem', color: '#3b82f6', textDecoration: 'none', fontWeight: 500 }}>
          &larr; 목록으로 돌아가기
        </a>
      </main>
    );
  }

  return <SheetViewer sheet={sheet} />;
}
