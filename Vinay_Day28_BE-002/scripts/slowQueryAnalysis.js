const pool = require("../config/db");

async function slowQuery() {

    const result = await pool.query(`
    EXPLAIN ANALYZE
    SELECT *
    FROM employees
    ORDER BY salary DESC
    `);

    console.table(result.rows);

    process.exit();

}

slowQuery();