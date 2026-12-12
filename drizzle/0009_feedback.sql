CREATE TABLE feedback_responses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  rating INTEGER NOT NULL DEFAULT 0,
  role TEXT NOT NULL DEFAULT '',
  found TEXT NOT NULL DEFAULT '',
  used TEXT NOT NULL DEFAULT '',
  helped TEXT NOT NULL DEFAULT '',
  improve TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  lang TEXT NOT NULL DEFAULT 'en',
  source TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
--> statement-breakpoint
CREATE INDEX feedback_responses_created ON feedback_responses(created_at);
