const pool = require("../config/db");

async function constraints() {

    const result = await pool.query(`
SELECT
table_name,
constraint_name,
constraint_type
FROM information_schema.table_constraints
WHERE table_schema='public'
`);

    console.table(result.rows);

    process.exit();

}

constraints();