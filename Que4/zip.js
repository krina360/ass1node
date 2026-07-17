const fs = require("fs");
const archiver = require("archiver");

const output = fs.createWriteStream("myFolder.zip");
const archive = archiver("zip");

archive.pipe(output);
archive.directory("myFolder", false);
archive.finalize();

console.log("ZIP file created.");