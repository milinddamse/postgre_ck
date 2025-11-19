const express = require('express');
const { Client } = require('pg');
const app = express();
const port = process.env.PORT || 8080;

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/users', async (req, res) => {
  const client = new Client({
    host: process.env.PGHOST,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE,
  });
  await client.connect();
  const r = await client.query('SELECT now() as now'); // simple test
  await client.end();
  res.json({ serverTime: r.rows[0].now });
});

app.listen(port, () => console.log(`backend listening on ${port}`));

