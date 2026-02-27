require('dotenv').config();

const { sql } = require('./db');

async function migrate() {
  console.log('Running migrations...');

  // Core incidents table — stores every cloud provider incident we detect
  await sql`
    CREATE TABLE IF NOT EXISTS incidents (
      id               SERIAL       PRIMARY KEY,
      provider         VARCHAR(50)  NOT NULL,
      incident_id      VARCHAR(255),
      title            TEXT         NOT NULL,
      status           VARCHAR(50)  NOT NULL,
      severity         VARCHAR(50),
      affected_regions TEXT[],
      started_at       TIMESTAMPTZ,
      resolved_at      TIMESTAMPTZ,
      last_updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
      raw              JSONB,
      created_at       TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
      UNIQUE (provider, incident_id)
    )
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS idx_incidents_provider
      ON incidents (provider)
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS idx_incidents_status
      ON incidents (status)
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS idx_incidents_started_at
      ON incidents (started_at DESC NULLS LAST)
  `;

  console.log('Migrations complete.');
}

migrate().catch((err) => {
  console.error('Migration failed:', err.message);
  process.exit(1);
});
