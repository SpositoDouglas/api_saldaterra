const { Pool } = require('pg');

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "comidas",
    password: "ddss2019",
    port: 5432,
})

module.exports = pool;