import { Client } from 'pg';

export const pgClient = new Client({
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    host: process.env.POSTGRES_HOST,
    port: 5432,
    database: process.env.POSTGRES_DB,
});

pgClient.on('error', (err) => {
    console.error('Postgres client error', err);
});