import dotenv from 'dotenv';
import pkg from 'pg';

dotenv.config();

const { Pool,types } = pkg;

// Override the default parser for numeric types to return strings
// return DATE as string instead of JavaScript Date object
// to JSON serialize the date as a string instead of an ISO string

types.setTypeParser(1082, (val) => val); // numeric

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {rejectUnauthorized: false},
});

pool.on('connect', () => {
    console.log('Connected to the database');
});

pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);
    process.exit(-1);
});

export default pool;