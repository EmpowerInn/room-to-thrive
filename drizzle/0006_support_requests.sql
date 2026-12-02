CREATE TABLE support_requests (
  id TEXT PRIMARY KEY,
  status_token TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending',
  lang TEXT NOT NULL DEFAULT 'en',
  parent_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  region TEXT NOT NULL,
  category TEXT NOT NULL,
  amount_cents INTEGER NOT NULL,
  reason TEXT NOT NULL,
  public_title TEXT NOT NULL,
  public_story TEXT NOT NULL,
  fundraiser_url TEXT NOT NULL DEFAULT '',
  gets_benefits TEXT NOT NULL DEFAULT 'unsure',
  ip_hash TEXT NOT NULL DEFAULT '',
  ai_review TEXT NOT NULL DEFAULT '',
  ai_reviewed_at TEXT,
  review_note TEXT NOT NULL DEFAULT '',
  decided_at TEXT,
  docs_purged_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
--> statement-breakpoint
CREATE INDEX support_requests_status ON support_requests(status, decided_at);
--> statement-breakpoint
CREATE INDEX support_requests_ip ON support_requests(ip_hash, created_at);
--> statement-breakpoint
CREATE TABLE support_documents (
  id TEXT PRIMARY KEY,
  request_id TEXT NOT NULL,
  doc_type TEXT NOT NULL,
  filename TEXT NOT NULL,
  mime TEXT NOT NULL,
  size INTEGER NOT NULL,
  sha256 TEXT NOT NULL,
  encrypted INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
--> statement-breakpoint
CREATE INDEX support_documents_request ON support_documents(request_id);
--> statement-breakpoint
CREATE TABLE support_document_chunks (
  document_id TEXT NOT NULL,
  idx INTEGER NOT NULL,
  data BLOB NOT NULL,
  PRIMARY KEY (document_id, idx)
);
