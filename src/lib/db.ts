export const db = null;

// Placeholder - will be replaced with actual D1 connection
// when deployed to Cloudflare

export interface DBQuery {
  select: () => any;
  insert: (data: any) => any;
  update: (data: any) => any;
  delete: () => any;
}
