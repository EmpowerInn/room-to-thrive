ALTER TABLE help_chat_messages ADD COLUMN ip_hash TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
CREATE INDEX help_chat_messages_ip_hash ON help_chat_messages(ip_hash, created_at);
