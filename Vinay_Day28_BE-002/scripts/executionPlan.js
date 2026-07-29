const pool = require("../config/db");

async function executionPlan() {

    const result = await pool.query(
        `EXPLAIN ANALYZE
         SELECT *
         FROM employees
         WHERE salary > 30000`
    );

    console.table(result.rows);

    process.exit();

}

executionPlan();