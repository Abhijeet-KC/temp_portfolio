import Database from "better-sqlite3";
import path from "node:path";

export type DemoLead = {
  id: number;
  name: string;
  email: string;
  message: string;
  source: string;
  createdAt: string;
};

const databasePath = path.join(process.cwd(), "data", "portfolio-demo.db");

const db = new Database(databasePath);

db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    source TEXT NOT NULL DEFAULT 'portfolio-site',
    createdAt TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

export function insertLead(input: { name: string; email: string; message: string; source?: string }) {
  const statement = db.prepare(
    "INSERT INTO leads (name, email, message, source, createdAt) VALUES (@name, @email, @message, @source, datetime('now'))"
  );

  const result = statement.run({
    name: input.name,
    email: input.email,
    message: input.message,
    source: input.source ?? "portfolio-site",
  });

  return result.lastInsertRowid;
}

export function getRecentLeads(limit = 10): DemoLead[] {
  const statement = db.prepare(
    "SELECT id, name, email, message, source, createdAt FROM leads ORDER BY id DESC LIMIT ?"
  );

  return statement.all(limit) as DemoLead[];
}
