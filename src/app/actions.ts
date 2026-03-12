"use server";

import fs from 'fs/promises';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data', 'sheets');

async function ensureDir() {
  try {
    await fs.mkdir(dataDir, { recursive: true });
  } catch (error) {
    console.error('Failed to create directory:', error);
  }
}

export async function saveSheet(name: string, data: any) {
  await ensureDir();
  const id = Date.now().toString();
  const sheetDocument = {
    id,
    title: name || 'Untitled Sheet',
    lastModified: new Date().toISOString().split('T')[0],
    data
  };
  await fs.writeFile(path.join(dataDir, `${id}.json`), JSON.stringify(sheetDocument, null, 2));
  return id;
}

export async function getSheets() {
  await ensureDir();
  try {
    const files = await fs.readdir(dataDir);
    const jsonFiles = files.filter(f => f.endsWith('.json'));
    const sheets = [];
    
    for (const file of jsonFiles) {
      try {
        const content = await fs.readFile(path.join(dataDir, file), 'utf-8');
        const parsed = JSON.parse(content);
        sheets.push({
          id: parsed.id,
          title: parsed.title,
          lastModified: parsed.lastModified
        });
      } catch (err) {
        console.error(`Failed to parse ${file}:`, err);
      }
    }
    
    // Sort by latest modified
    return sheets.sort((a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime());
  } catch (e) {
    return [];
  }
}

export async function getSheetById(id: string) {
  await ensureDir();
  try {
    const content = await fs.readFile(path.join(dataDir, `${id}.json`), 'utf-8');
    return JSON.parse(content);
  } catch (e) {
    return null;
  }
}
