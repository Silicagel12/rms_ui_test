"use client";

import React, { useMemo } from 'react';
import { Rnd } from 'react-rnd';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from '@tanstack/react-table';
import Link from 'next/link';
import dataMock from '../../../../../data/dataMock.json';

type CellData = {
  type: string;
  value: string;
};

// Read-only cell component
function ViewCell({ cellData }: { cellData?: CellData }) {
  if (!cellData || !cellData.type) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ fontSize: '12px', color: '#94a3b8', fontStyle: 'italic', background: '#f8fafc', padding: '4px 8px', borderRadius: '4px', border: '1px dashed #e2e8f0', textAlign: 'center' }}>[ 빈 셀 ]</div>
      </div>
    );
  }

  const { type, value } = cellData;

  if (type === 'text') {
    return <div style={{ fontSize: '13px', color: '#334155', padding: '6px 8px', background: '#f1f5f9', borderRadius: '6px', textAlign: 'center' }}>{value || '-'}</div>;
  }

  if (type === 'data_read') {
    const mockValue = (dataMock as any)[value];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ fontSize: '14px', color: '#0f172a', fontWeight: 700, padding: '6px 8px', background: '#dcfce7', borderRadius: '6px', border: '1px solid #bbf7d0', textAlign: 'center', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.05)' }}>
          {mockValue !== undefined ? mockValue : 'No Data'}
        </div>
      </div>
    );
  }

  if (type === 'data_write') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <input 
          type="number" 
          placeholder="값 입력..." 
          style={{ width: '100%', minWidth: 0, padding: '6px 8px', borderRadius: '6px', border: '1px solid #fecaca', fontSize: '13px', boxSizing: 'border-box', background: '#fff1f2', outline: 'none', color: '#991b1b', fontWeight: 600, textAlign: 'center' }} 
        />
      </div>
    );
  }

  return null;
}

// Sub-component for individual read-only tables
function StaticTable({ tableData }: any) {
  const { rows: rowCount, cols: colCount } = tableData;

  const memoizedData = useMemo(() => {
    let data = [];
    for (let r = 0; r < rowCount; r++) {
      let rowObj: any = { id: `row_${r}` };
      for (let c = 0; c < colCount; c++) {
        rowObj[`col_${c}`] = '';
      }
      data.push(rowObj);
    }
    return data;
  }, [rowCount, colCount]);

  const memoizedColumns = useMemo(() => {
    const columns: ColumnDef<any>[] = [];
    for (let c = 0; c < colCount; c++) {
      columns.push({
        header: `Col ${c + 1}`,
        accessorKey: `col_${c}`,
        cell: info => {
          const key = `${info.row.original.id}-${info.column.id}`;
          return <ViewCell cellData={tableData.cells?.[key]} />;
        },
      });
    }
    return columns;
  }, [colCount]);

  const table = useReactTable({
    data: memoizedData,
    columns: memoizedColumns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Rnd
      size={{ width: tableData.width, height: tableData.height }}
      position={{ x: tableData.x, y: tableData.y }}
      disableDragging={true}
      enableResizing={false}
      style={{
        background: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(10px)',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}
    >
      <div 
        style={{ 
          background: '#f8fafc', 
          padding: '0.5rem 1rem', 
          borderBottom: '1px solid #e2e8f0', 
          fontWeight: 600, 
          color: '#475569', 
          display: 'flex', 
          justifyContent: 'center',
          alignItems: 'center',
          userSelect: 'none'
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>
          그리드 표 ({rowCount}행 × {colCount}열)
        </span>
      </div>

      <div style={{ flex: 1, padding: '1.25rem', overflow: 'auto', background: 'white' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id} style={{ textAlign: 'left', padding: '0 0.25rem 0.5rem', borderBottom: '2px solid #e2e8f0', color: '#64748b', fontWeight: 600, minWidth: '120px', fontSize: '12px' }}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr key={row.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} style={{ padding: '0.5rem 0.25rem', verticalAlign: 'top' }}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Rnd>
  );
}

export default function SheetViewer({ sheet }: { sheet: any }) {
  const tables = sheet.data || [];

  return (
    <main style={{ height: '100vh', display: 'flex', flexDirection: 'column', boxSizing: 'border-box', background: '#f8fafc', padding: '1.5rem', fontFamily: `'Inter', system-ui, sans-serif` }}>
      <header style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
            {sheet.title} 
            <span style={{ fontSize: '11px', fontWeight: 600, color: '#475569', background: '#e2e8f0', padding: '4px 8px', borderRadius: '12px' }}>View Only</span>
          </h1>
          <p style={{ color: '#64748b', marginTop: '0.25rem', fontSize: '0.9rem' }}>
            마지막 수정일: {sheet.lastModified} &nbsp;&bull;&nbsp; ID: {sheet.id}
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link href="/sheet" style={{ background: 'white', border: '1px solid #cbd5e1', color: '#334155', padding: '8px 16px', borderRadius: '6px', fontSize: '13px', textDecoration: 'none', fontWeight: 500, boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
            &larr; 목록으로
          </Link>
        </div>
      </header>

      <div 
        style={{ 
          position: 'relative', 
          width: '100%', 
          flex: 1, 
          background: '#ffffff',
          backgroundImage: 'radial-gradient(#e2e8f0 1.5px, transparent 1.5px)',
          backgroundSize: '30px 30px',
          border: '2px dashed #cbd5e1',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.03)'
        }}
      >
        {tables.length === 0 && (
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#94a3b8', textAlign: 'center', pointerEvents: 'none' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem', opacity: 0.5 }}>🗂️</div>
            <p style={{ fontSize: '1.2rem', fontWeight: 500, color: '#64748b' }}>저장된 테이블이 없습니다.</p>
          </div>
        )}

        {tables.map((table: any) => (
          <StaticTable key={table.id} tableData={table} />
        ))}
      </div>
    </main>
  );
}
