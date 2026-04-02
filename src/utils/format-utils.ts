export function formatTable(rows: Record<string, string>[]): string {
  if (rows.length === 0) return '';

  const columns = Object.keys(rows[0]);
  
  // Calculate column widths
  const widths: Record<string, number> = {};
  columns.forEach(col => {
    const headerWidth = col.length;
    const maxDataWidth = Math.max(...rows.map(row => String(row[col]).length));
    widths[col] = Math.max(headerWidth, maxDataWidth) + 2;
  });

  // Build header
  let table = '';
  
  // Header row
  columns.forEach(col => {
    table += col.padEnd(widths[col]);
  });
  table += '\n';

  // Separator
  columns.forEach(col => {
    table += '-'.repeat(widths[col]);
  });
  table += '\n';

  // Data rows
  rows.forEach(row => {
    columns.forEach(col => {
      table += String(row[col]).padEnd(widths[col]);
    });
    table += '\n';
  });

  return table;
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.substring(0, maxLength - 3) + '...';
}
