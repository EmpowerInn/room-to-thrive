ALTER TABLE help_chat_messages ADD COLUMN is_ai INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE help_chat_messages ADD COLUMN needs_admin INTEGER NOT NULL DEFAULT 0;
