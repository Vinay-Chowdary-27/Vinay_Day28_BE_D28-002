const fs = require("fs");

const path = "./backups/backup.sql";

if (fs.existsSync(path)) {

    const size = fs.statSync(path).size;

    console.log("Backup Found");

    console.log("Size:", size, "Bytes");

} else {

    console.log("Backup Missing");

}