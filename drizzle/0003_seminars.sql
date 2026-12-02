CREATE TABLE seminars (
 id TEXT PRIMARY KEY,
 lang TEXT NOT NULL DEFAULT 'en',
 title TEXT NOT NULL,
 body TEXT NOT NULL,
 host TEXT NOT NULL DEFAULT '',
 starts_at TEXT NOT NULL,
 duration_min INTEGER NOT NULL DEFAULT 60,
 platform TEXT NOT NULL DEFAULT '',
 join_link TEXT NOT NULL DEFAULT '',
 recording_link TEXT NOT NULL DEFAULT '',
 access_notes TEXT NOT NULL DEFAULT '',
 capacity INTEGER NOT NULL DEFAULT 0,
 status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled','cancelled')),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE TABLE seminar_registrations (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 seminar_id TEXT NOT NULL DEFAULT '',
 name TEXT NOT NULL,
 email TEXT NOT NULL,
 child_age TEXT NOT NULL DEFAULT '',
 access_needs TEXT NOT NULL DEFAULT '',
 questions TEXT NOT NULL DEFAULT '',
 status TEXT NOT NULL DEFAULT 'registered' CHECK (status IN ('registered','waitlist','interest')),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE UNIQUE INDEX seminar_registrations_unique ON seminar_registrations(seminar_id,email);
--> statement-breakpoint
CREATE INDEX seminars_starts_at ON seminars(starts_at);
