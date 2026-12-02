ALTER TABLE seminar_registrations ADD COLUMN lang TEXT NOT NULL DEFAULT 'en';
--> statement-breakpoint
ALTER TABLE seminar_registrations ADD COLUMN tz TEXT NOT NULL DEFAULT 'UTC';
--> statement-breakpoint
ALTER TABLE seminar_registrations ADD COLUMN cancel_token TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
CREATE INDEX seminar_registrations_cancel_token ON seminar_registrations(cancel_token);
