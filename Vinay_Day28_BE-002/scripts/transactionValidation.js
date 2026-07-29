const pool = require("../config/db");

async function validate() {

    const client = await pool.connect();

    try {

        await client.query("BEGIN");

        await client.query(`
        INSERT INTO departments(department_name)
        VALUES('Testing')
        `);

        await client.query("ROLLBACK");

        console.log("Rollback Successful");

    }

    catch (err) {

        console.log(err.message);

    }

    finally {

        client.release();

        process.exit();

    }

}

validate();