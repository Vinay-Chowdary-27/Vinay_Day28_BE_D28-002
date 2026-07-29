const pool = require("../config/db");

async function review() {

    const result = await pool.query(`
    SELECT
    tablename,
    indexname
    FROM pg_indexes
    WHERE schemaname='public'
    `);

    console.table(result.rows);

    process.exit();

}

review();