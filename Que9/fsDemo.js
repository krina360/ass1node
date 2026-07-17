const fs = require("fs");

// 1. Create and write a file
fs.writeFileSync("sample.txt", "Hello NodeJS File System Module");

console.log("File created and data written.");

// 2. Read file content
let data = fs.readFileSync("sample.txt", "utf8");
console.log("File Content:", data);

// 3. Append data to file
fs.appendFileSync("sample.txt", "\nThis is appended text.");

console.log("Data appended successfully.");

// 4. Check file exists
if (fs.existsSync("sample.txt")) {
    console.log("File exists.");
}

// 5. Get file information
let stats = fs.statSync("sample.txt");
console.log("File Size:", stats.size, "bytes");

// 6. Rename file
fs.renameSync("sample.txt", "newSample.txt");
console.log("File renamed.");

// 7. Delete file
fs.unlinkSync("newSample.txt");
console.log("File deleted.");