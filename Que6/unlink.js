const fs = require("fs");

// Promisify fs.unlink
function deleteFile(fileName) {
    return new Promise((resolve, reject) => {

        fs.unlink(fileName, (err) => {

            if (err) {
                reject(err);
            } else {
                resolve("File deleted successfully");
            }

        });

    });
}

// Calling the promisified function
async function removeFile() {

    try {
        let result = await deleteFile("sample.txt");
        console.log(result);
    }
    catch (error) {
        console.log("Error:", error.message);
    }

}

removeFile();