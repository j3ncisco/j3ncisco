const { neon } = require('@neondatabase/serverless');
require('dotenv').config();

if (!process.env.DATABASE_URL && process.env.NODE_ENV !== 'test') {
  throw new Error('DATABASE_URL environment variable is required');
}

// In test mode without a real DB, export a no-op stub so unit tests can run
// without a live Neon connection.
const sql =
  process.env.DATABASE_URL
    ? neon(process.env.DATABASE_URL)
    : async () => [];

module.exports = { sql };
