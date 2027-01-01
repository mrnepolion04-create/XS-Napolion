-- XS-Napolion D1 Database

CREATE TABLE IF NOT EXISTS access_keys (
  key_id TEXT PRIMARY KEY NOT NULL,
  app_id TEXT NOT NULL,
  key_hash TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  revoked_at TEXT DEFAULT NULL
);

CREATE INDEX IF NOT EXISTS idx_access_keys_app_id
ON access_keys (app_id);

CREATE INDEX IF NOT EXISTS idx_access_keys_app_active
ON access_keys (app_id, revoked_at, expires_at);

CREATE INDEX IF NOT EXISTS idx_access_keys_expiry
ON access_keys (expires_at);
