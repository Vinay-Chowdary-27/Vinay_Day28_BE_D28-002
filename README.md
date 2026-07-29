## Objective

This project focuses on improving PostgreSQL database performance, reliability, and integrity by analyzing query execution, reviewing indexes, validating transactions, verifying backups, checking constraints, and generating a benchmark report.

## Technologies Used

* Node.js
* PostgreSQL
* pg
* dotenv

## Project Structure

```
config/
scripts/
backups/
reports/
screenshots/
.env
package.json
README.md
```

## Installation

1. Install Node.js.
2. Install PostgreSQL.
3. Create a PostgreSQL database named `day28`.
4. Clone or copy the project folder.
5. Open the project in Visual Studio Code.
6. Install dependencies:

```bash
npm install
```

7. Create a `.env` file with:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=1234
DB_NAME=day28
```

## Available Scripts

```bash
npm run execution
```

Displays the execution plan for SQL queries.

```bash
npm run indexes
```

Lists all indexes in the public schema.

```bash
npm run backup
```

Verifies that the database backup file exists and displays its size.

```bash
npm run transaction
```

Tests transaction handling using `BEGIN` and `ROLLBACK`.

```bash
npm run slow
```

Analyzes the execution plan for a potentially slow query.

```bash
npm run constraints
```

Displays all table constraints.

```bash
npm run benchmark
```

Measures query execution time and generates a benchmark report in the `reports` folder.

## Features

* SQL Execution Plan Analysis
* Database Index Review
* Automated Backup Verification
* Transaction Validation
* Slow Query Analysis
* Constraint Integrity Validation
* Database Performance Benchmark Report

## Expected Output

* Execution plan displayed in the terminal.
* Index information listed.
* Backup verification status.
* Transaction rollback confirmation.
* Constraint information displayed.
* Benchmark report generated in `reports/benchmark-report.txt`.
