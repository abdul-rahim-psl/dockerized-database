import { Pool } from 'pg';

// Create a new Pool instance to connect to the PostgreSQL database
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'notes_db',
  password: 'postgres',
  port: 5432,
});

export default pool;
