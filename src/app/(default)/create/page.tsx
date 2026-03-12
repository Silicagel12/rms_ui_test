"use client";

import React, { useState, useMemo } from 'react';
import { Rnd } from 'react-rnd';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from '@tanstack/react-table';
import { saveSheet } from '../../actions';
import addresses from '../../../../data/Address/address.json';

type CellData = {
  type: string;
  value: string;
};

// Cell Component for configuration
function ConfigurableCell({ cellData, onChange }: { cellData?: CellData, onChange: (data: CellData | null) => void }) {
  const cellType = cellData?.type || '';
  const cellValue = cellData?.value || '';

  const setCellType = (type: string) => {
    if (!type) {
      onChange(null);
    } else {
      onChange({ type, value: '' });
    }
  };

  const setCellValue = (value: string) => {
    if (cellType) {
      onChange({ type: cellType, value });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {!cellType ? (
        <select 
          value={cellType} 
          onChange={e => setCellType(e.target.value)}
          style={{
            width: '100%',
            padding: '6px 8px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            fontSize: '12px',
            background: '#f8fafc',
            color: '#334155',
            cursor: 'pointer',
            outline: 'none',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
          }}
        >
          <option value="" disabled>타입 선택...</option>
          <option value="text">입력 (Text)</option>
          <option value="data_read">데이터 (READ)</option>
          <option value="data_write">데이터 (WRITE)</option>
        </select>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {cellType === 'text' ? (
            <input 
              type="text" 
              placeholder="텍스트 입력" 
              value={cellValue}
              onChange={e => setCellValue(e.target.value)}
              style={{ flex: 1, minWidth: 0, padding: '5px 6px', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '12px', boxSizing: 'border-box', outline: 'none' }} 
            />
          ) : (
            <select 
              value={cellValue}
              onChange={e => setCellValue(e.target.value)}
              style={{ 
                flex: 1, 
                minWidth: 0, 
                padding: '5px 6px', 
                borderRadius: '6px', 
                border: cellType === 'data_read' ? '1px solid #86efac' : '1px solid #fca5a5', 
                fontSize: '12px', 
                boxSizing: 'border-box', 
                background: cellType === 'data_read' ? '#f0fdf4' : '#fef2f2', 
                outline: 'none',
                cursor: 'pointer'
              }} 
            >
              <option value="" disabled>데이터 선택...</option>
              {addresses.map((addr: any, idx: number) => (
                <option key={idx} value={addr.name}>{addr.name}</option>
              ))}
            </select>
          )}
          <button 
            onClick={() => setCellType('')}
            style={{ 
              background: '#fee2e2', 
              border: 'none', 
              cursor: 'pointer', 
              color: '#ef4444', 
              fontSize: '14px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              height: '20px',
              width: '20px',
              borderRadius: '4px',
              transition: 'background 0.2s',
              flexShrink: 0,
              lineHeight: '0',
              padding: 0
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#fecaca'}
            onMouseOut={(e) => e.currentTarget.style.background = '#fee2e2'}
            title="타입 다시 선택"
          >
            &times;
          </button>
        </div>
      )}
    </div>
  );
}

type TableItem = {
  id: string;
  x: number;
  y: number;
  width: number | string;
  height: number | string;
  rows: number;
  cols: number;
  cells: Record<string, CellData>;
};

export default function CreateSheetPage() {
  const [tables, setTables] = useState<TableItem[]>([]);
  const [inputRows, setInputRows] = useState(3);
  const [inputCols, setInputCols] = useState(3);
  
  const [sheetName, setSheetName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!sheetName.trim()) {
      alert('시트의 이름을 입력해주세요.');
      return;
    }
    
    setIsSaving(true);
    try {
      const id = await saveSheet(sheetName, tables);
      alert(`저장이 완료되었습니다. (ID: ${id})`);
      // Optionally redirect to sheet list or stay here
    } catch (e) {
      alert('저장 중 오류가 발생했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const addTable = () => {
    setTables([
      ...tables,
      {
        id: `table-${Date.now()}`,
        x: tables.length * 20 + 50,
        y: tables.length * 20 + 50,
        width: Math.max(inputCols * 140 + 40, 250), // Adjusted starting width based on columns
        height: Math.max(inputRows * 80 + 80, 200), // Adjusted starting height based on rows
        rows: inputRows,
        cols: inputCols,
        cells: {}
      }
    ]);
  };

  const removeTable = (id: string) => {
    setTables(tables.filter(t => t.id !== id));
  };

  const updateTablePosition = (id: string, x: number, y: number) => {
    setTables(tables.map(t => (t.id === id ? { ...t, x, y } : t)));
  };

  const updateTableSize = (id: string, width: number | string, height: number | string, x: number, y: number) => {
    setTables(tables.map(t => (t.id === id ? { ...t, width, height, x, y } : t)));
  };

  const updateTableCell = (tableId: string, cellKey: string, cellData: CellData | null) => {
    setTables(prev => prev.map(t => {
      if (t.id === tableId) {
        const newCells = { ...(t.cells || {}) };
        if (cellData === null) {
          delete newCells[cellKey];
        } else {
          newCells[cellKey] = cellData;
        }
        return { ...t, cells: newCells };
      }
      return t;
    }));
  };

  return (
    <main style={{ height: '100vh', display: 'flex', flexDirection: 'column', boxSizing: 'border-box', background: '#f8fafc', padding: '1.5rem', fontFamily: `'Inter', system-ui, sans-serif` }}>
      <header style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', flexShrink: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>Create Sheet Layout</h1>
            <input
              type="text"
              placeholder="시트 이름 입력..."
              value={sheetName}
              onChange={e => setSheetName(e.target.value)}
              style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outlineColor: '#3b82f6', width: '200px' }}
            />
            <button
              onClick={handleSave}
              disabled={isSaving}
              style={{
                background: isSaving ? '#94a3b8' : '#10b981', color: 'white', padding: '0 1rem',
                borderRadius: '6px', border: 'none', cursor: isSaving ? 'wait' : 'pointer',
                fontWeight: 600, height: '32px', fontSize: '13px',
                display: 'flex', alignItems: 'center', gap: '6px', transition: 'background 0.2s'
              }}
            >
              {isSaving ? '저장 중...' : '💾 저장하기'}
            </button>
          </div>
          <p style={{ color: '#64748b', margin: 0, fontSize: '0.9rem' }}>차원(행/열)을 설정하고 캔버스에 표를 추가한 후 내부 셀을 커스텀하세요.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', background: 'white', padding: '0.75rem 1rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -2px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px' }}>행 (Rows)</label>
            <input 
              type="number" 
              min={1} max={20}
              value={inputRows} 
              onChange={e => setInputRows(Number(e.target.value))}
              style={{ padding: '6px', borderRadius: '8px', border: '1px solid #cbd5e1', width: '60px', textAlign: 'center', fontSize: '13px', outlineColor: '#3b82f6' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px' }}>열 (Cols)</label>
            <input 
              type="number" 
              min={1} max={20}
              value={inputCols} 
              onChange={e => setInputCols(Number(e.target.value))}
              style={{ padding: '6px', borderRadius: '8px', border: '1px solid #cbd5e1', width: '60px', textAlign: 'center', fontSize: '13px', outlineColor: '#3b82f6' }}
            />
          </div>
          <button 
            onClick={addTable}
            style={{
              background: '#3b82f6', color: 'white', padding: '0 1.25rem', 
              borderRadius: '8px', border: 'none', cursor: 'pointer', 
              fontWeight: 600, boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.4)',
              transition: 'transform 0.1s, background 0.2s',
              height: '36px', marginTop: '18px', fontSize: '13px',
              display: 'flex', alignItems: 'center', gap: '6px'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#2563eb'}
            onMouseOut={(e) => e.currentTarget.style.background = '#3b82f6'}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.96)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Add Table
          </button>
        </div>
      </header>

      {/* The Canvas Area */}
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
            <p style={{ fontSize: '1.2rem', fontWeight: 500, color: '#64748b' }}>캔버스가 비어있습니다</p>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>상단에서 표의 행과 열을 설정한 뒤, "Add Table" 버튼을 눌러주세요.</p>
          </div>
        )}

        {tables.map(table => (
          <DraggableTable 
            key={table.id}
            tableData={table}
            onDragStop={(e: any, d: any) => updateTablePosition(table.id, d.x, d.y)}
            onResizeStop={(e: any, dir: any, ref: any, delta: any, position: any) => {
              updateTableSize(table.id, ref.style.width, ref.style.height, position.x, position.y);
            }}
            onRemove={() => removeTable(table.id)}
            onCellChange={updateTableCell}
          />
        ))}
      </div>
    </main>
  );
}

// Sub-component for individual tables
function DraggableTable({ tableData, onDragStop, onResizeStop, onRemove, onCellChange }: any) {

  const { rows: rowCount, cols: colCount } = tableData;

  // Generate dynamic empty data grid based on user dimensions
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

  // Generate dynamic columns
  const memoizedColumns = useMemo(() => {
    const columns: ColumnDef<any>[] = [];
    for (let c = 0; c < colCount; c++) {
      columns.push({
        header: `Col ${c + 1}`,
        accessorKey: `col_${c}`,
        id: `col_${c}`,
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
      onDragStop={onDragStop}
      onResizeStop={onResizeStop}
      bounds="parent"
      dragHandleClassName="drag-handle"
      minWidth={300}
      minHeight={150}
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
      {/* Drag Handle */}
      <div 
        className="drag-handle" 
        style={{ 
          background: '#f8fafc', 
          padding: '0.75rem 1.25rem', 
          cursor: 'move', 
          borderBottom: '1px solid #e2e8f0', 
          fontWeight: 600, 
          color: '#475569', 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          userSelect: 'none'
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>
          그리드 표 ({rowCount}행 × {colCount}열)
        </span>
        <button 
          onClick={onRemove}
          style={{ 
            background: '#fee2e2', 
            border: 'none', 
            cursor: 'pointer', 
            color: '#ef4444', 
            fontSize: '1rem', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '24px',
            width: '24px',
            borderRadius: '6px',
            transition: 'background 0.2s',
            lineHeight: '0'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = '#fecaca'}
          onMouseOut={(e) => e.currentTarget.style.background = '#fee2e2'}
          title="Remove Table"
        >
          &times;
        </button>
      </div>

      {/* Table Content */}
      <div className="table-container" style={{ flex: 1, padding: '1.25rem', overflow: 'auto', background: 'white' }}>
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
              <tr key={row.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}>
                {row.getVisibleCells().map(cell => {
                  const cellKey = `${row.original.id}-${cell.column.id}`;
                  return (
                    <td key={cell.id} style={{ padding: '0.5rem 0.25rem', verticalAlign: 'top', fontSize: '12px' }}>
                      <ConfigurableCell 
                        cellData={tableData.cells?.[cellKey]} 
                        onChange={(data) => onCellChange(tableData.id, cellKey, data)} 
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Rnd>
  );
}
