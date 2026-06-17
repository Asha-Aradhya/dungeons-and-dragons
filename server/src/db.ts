import Database from 'better-sqlite3';
import path from 'path';

export const db = new Database(path.resolve(__dirname, '../app.db'));

// Children are removed automatically when a parent row is deleted.
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS parties (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS party_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    party_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    level INTEGER NOT NULL,
    character_class TEXT,
    FOREIGN KEY (party_id) REFERENCES parties(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS encounters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    party_name TEXT NOT NULL DEFAULT '',
    difficulty TEXT NOT NULL DEFAULT '',
    adjusted_xp INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS encounter_party_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    encounter_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    level INTEGER NOT NULL,
    character_class TEXT,
    FOREIGN KEY (encounter_id) REFERENCES encounters(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS encounter_monsters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    encounter_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    xp INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    challenge_rating TEXT,
    FOREIGN KEY (encounter_id) REFERENCES encounters(id) ON DELETE CASCADE
  );
`);
