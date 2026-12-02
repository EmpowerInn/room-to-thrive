CREATE TABLE help_chat_messages (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 thread TEXT NOT NULL,
 sender TEXT NOT NULL CHECK (sender IN ('family','team')),
 body TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE INDEX help_chat_messages_thread_id ON help_chat_messages(thread,id);
