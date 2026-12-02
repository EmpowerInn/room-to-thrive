CREATE TABLE entries (id TEXT PRIMARY KEY, kind TEXT NOT NULL CHECK (kind IN ('guide','activity','place','lesson')), lang TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL, location TEXT NOT NULL, event_date TEXT NOT NULL, link TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);


