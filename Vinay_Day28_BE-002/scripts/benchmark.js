const pool = require("../config/db");

const fs = require("fs");

async function benchmark() {

    const start = Date.now();

    await pool.query("SELECT * FROM employees");

    const end = Date.now();

    const report =
`Database Benchmark Report

Execution Time : ${end-start} ms
Status : Success
`;

    fs.writeFileSync(
        "./reports/benchmark-report.txt",
        report
    );

    console.log(report);

    process.exit();

}

benchmark();